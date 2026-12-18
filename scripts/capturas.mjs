/**
 * Fotografa o relatório para conferir antes de mandar: a página inteira a 390,
 * 768 e 1440 px de largura, nos temas claro e escuro, em partes de 4000 px, e
 * gera o PDF como sai da impressão do navegador (relatorio.pdf, A4). Tudo vai
 * para capturas/ (fora do git).
 *
 *   npm run build && npm run start      (num terminal)
 *   npm run capturas                    (em outro)
 *
 * Opções: `--url http://localhost:3000` (o padrão) e `--saida pasta`.
 * Confira o quadro de articulação no celular, a ficha ao lado do texto no
 * computador, o quadro geral em blocos no celular, nada saindo da tela e, no
 * PDF, as quebras de página.
 *
 * Usa o movimento reduzido, para as animações de entrada não pegarem a tela no
 * meio. Precisa do Chrome ou do Edge; em outro lugar, informe o caminho na
 * variável CHROME.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = resolve(fileURLToPath(new URL("..", import.meta.url)));
const opcao = (nome, padrao) => {
  const i = process.argv.indexOf(`--${nome}`);
  return i > 0 ? (process.argv[i + 1] ?? padrao) : padrao;
};
const base = opcao("url", "http://localhost:3000").replace(/\/$/, "");
const saida = resolve(raiz, opcao("saida", "capturas"));

const TELAS = [["relatorio", "/"]];
const LARGURAS = [390, 768, 1440];
/** Altura de cada parte da captura, em px. */
const PARTE = 4000;
const TEMAS = ["claro", "escuro"];

const chrome = [
  process.env.CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((c) => c && existsSync(c));
if (!chrome) throw new Error("Chrome ou Edge não encontrado: informe o caminho na variável CHROME.");

try {
  await fetch(base);
} catch {
  throw new Error(`O site não respondeu em ${base}. Suba antes com npm run start (ou npm run dev).`);
}

const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
const perfil = mkdtempSync(join(tmpdir(), "capturas-"));
const porta = 9300 + Math.floor(Math.random() * 500);
const navegador = spawn(
  chrome,
  ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${porta}`, `--user-data-dir=${perfil}`, "about:blank"],
  { stdio: "ignore" },
);

try {
  let pagina;
  for (let i = 0; i < 60 && !pagina; i++) {
    await espera(250);
    try {
      const abas = await (await fetch(`http://127.0.0.1:${porta}/json`)).json();
      pagina = abas.find((a) => a.type === "page");
    } catch {}
  }
  if (!pagina) throw new Error("O Chrome não abriu a porta de depuração.");

  const ws = new WebSocket(pagina.webSocketDebuggerUrl);
  await new Promise((ok) => ws.addEventListener("open", ok, { once: true }));
  let id = 0;
  const pendentes = new Map();
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pendentes.has(m.id)) {
      pendentes.get(m.id)(m.result ?? {});
      pendentes.delete(m.id);
    }
  });
  const cdp = (method, params = {}) =>
    new Promise((ok) => {
      pendentes.set(++id, ok);
      ws.send(JSON.stringify({ id, method, params }));
    });
  const avalia = async (expression) =>
    (await cdp("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.value;

  await cdp("Page.enable");
  await cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  mkdirSync(saida, { recursive: true });
  const avisos = [];

  for (const [nome, caminho] of TELAS)
    for (const largura of LARGURAS)
      for (const tema of TEMAS) {
        await cdp("Emulation.setDeviceMetricsOverride", { width: largura, height: 900, deviceScaleFactor: 1, mobile: largura < 700 });
        await cdp("Page.navigate", { url: `${base}${caminho}?tema=${tema}` });
        await espera(1500);
        // Desce a página inteira, para as imagens com loading="lazy" carregarem, e volta ao topo.
        const estado = await avalia(`(async () => {
          for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.8) {
            scrollTo(0, y);
            await new Promise((ok) => setTimeout(ok, 120));
          }
          scrollTo(0, 0);
          // Imagem escondida (logo do outro tema, ampliação fechada) nunca carrega: espera no máximo 5 s.
          const carregando = [...document.images].filter((i) => !i.complete);
          await Promise.race([
            Promise.all(carregando.map((i) => new Promise((ok) => i.addEventListener("load", ok) || i.addEventListener("error", ok)))),
            new Promise((ok) => setTimeout(ok, 5000)),
          ]);
          await document.fonts.ready;
          return {
            largura: document.documentElement.scrollWidth,
            altura: document.documentElement.scrollHeight,
            // Sem endereço é de propósito (o visor da ampliação só o ganha ao abrir).
            quebradas: [...document.images]
              .filter((i) => (i.currentSrc || i.getAttribute("src")) && i.complete && i.naturalWidth === 0)
              .map((i) => i.currentSrc || i.src),
          };
        })()`);
        const arquivo = `${nome}-${largura}-${tema}`;
        if (estado.largura > largura) avisos.push(`${arquivo}: a página tem ${estado.largura} px de largura, mais que a tela`);
        for (const src of estado.quebradas) avisos.push(`${arquivo}: imagem não carregou: ${src}`);
        // O Chrome não fotografa mais de ~16 mil px de uma vez: página comprida sai em partes (-1, -2…).
        const partes = Math.ceil(estado.altura / PARTE);
        for (let i = 0; i < partes; i++) {
          const y = i * PARTE;
          const foto = await cdp("Page.captureScreenshot", {
            format: "png",
            captureBeyondViewport: true,
            clip: { x: 0, y, width: largura, height: Math.min(PARTE, estado.altura - y), scale: 1 },
          });
          const nomeDoArquivo = `${arquivo}${partes > 1 ? `-${i + 1}` : ""}.png`;
          writeFileSync(join(saida, nomeDoArquivo), Buffer.from(foto.data, "base64"));
          console.log(`  ${nomeDoArquivo}`);
        }
      }

  // PDF: o tema claro, como o diretor recebe. A impressão usa as regras de @media print.
  await cdp("Emulation.clearDeviceMetricsOverride");
  await cdp("Page.navigate", { url: `${base}/?tema=claro` });
  await espera(1500);
  await avalia(`(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 700) {
      scrollTo(0, y);
      await new Promise((ok) => setTimeout(ok, 60));
    }
    await Promise.race([
      Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((ok) => i.addEventListener("load", ok) || i.addEventListener("error", ok)))),
      new Promise((ok) => setTimeout(ok, 5000)),
    ]);
    await document.fonts.ready;
  })()`);
  const pdf = await cdp("Page.printToPDF", { printBackground: true, preferCSSPageSize: true });
  writeFileSync(join(saida, "relatorio.pdf"), Buffer.from(pdf.data, "base64"));
  console.log("  relatorio.pdf");

  ws.close();
  console.log(`\n${TELAS.length * LARGURAS.length * TEMAS.length} telas e o PDF em ${saida}`);
  if (avisos.length) {
    console.error(`\nAtenção:\n${avisos.map((a) => `  ${a}`).join("\n")}`);
    process.exitCode = 1;
  }
} finally {
  navegador.kill();
  await espera(300);
  rmSync(perfil, { recursive: true, force: true, maxRetries: 3 });
}
