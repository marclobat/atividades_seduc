/**
 * Confere o conteúdo do site antes do build, para nada ir ao ar quebrado:
 *
 *   npm run verificar
 *
 * Roda sozinho antes de `npm run build` (script `prebuild`): se achar um erro,
 * o build para e o deploy na Vercel não sai. A lista diz o arquivo, a
 * atividade e o campo de cada problema. No padrão do verificador do currículo.
 *
 * O que confere:
 * - campos obrigatórios de cada atividade, frente e situação válidas, slug único;
 * - imagens: existem, têm a proporção declarada, alt e legenda preenchidos e
 *   diferentes; atividade com imagem tem a miniatura do cartão;
 * - atividades relacionadas;
 * - nada sem tratamento em public/: só WebP dentro de public/atividades/<slug>/
 *   de uma atividade da lista, sem PNG, JPG, markdown nem pastas soltas; a
 *   única exceção é o relatório formal assinado (perfil.relatorioFormal), que
 *   precisa ser PDF e ter o tamanho que o botão da capa anuncia;
 * - pontuação: aspas e apóstrofos retos, " - " no lugar de travessão, "...",
 *   hífen em intervalo de anos, espaço duplo, colchete sem fechar.
 *
 * Campos pendentes "[assim]" não são erro (somem no build de produção): só
 * são contados. Precisa do Node 22.18 ou mais novo, que lê TypeScript; num Node
 * mais antigo, avisa e não trava o build por causa da ferramenta.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import * as modulo from "node:module";
import { join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

if (typeof modulo.registerHooks !== "function" || !process.features?.typescript) {
  console.warn(`verificar: o Node ${process.version} não lê TypeScript; verificação pulada (use o Node 24).`);
  process.exit(0);
}

// Os arquivos de dados importam "../lib/pendentes", sem extensão, como o Next aceita.
modulo.registerHooks({
  resolve: (alvo, contexto, proximo) =>
    proximo(/^\.\.?\/[\w/-]+$/.test(alvo) && contexto.parentURL?.includes("/src/") ? `${alvo}.ts` : alvo, contexto),
});

const raiz = resolve(fileURLToPath(new URL("..", import.meta.url)));
const dados = (nome) => import(pathToFileURL(join(raiz, "src/data", nome)).href);
const { atividades, frentes, contarPendencias } = await dados("atividades.ts");
const { perfil } = await dados("perfil.ts");

/** @type {{ onde: string; problema: string }[]} */
const erros = [];
const erro = (onde, problema) => erros.push({ onde, problema });

// ---------- Arquivos e medidas ----------

/** Largura e altura de um WebP, lidas do cabeçalho. Outros formatos: null. */
function medidas(caminho) {
  const b = readFileSync(caminho);
  if (b.length > 30 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const tipo = b.toString("ascii", 12, 16);
    if (tipo === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (tipo === "VP8L") {
      const v = b.readUInt32LE(21);
      return [1 + (v & 0x3fff), 1 + ((v >>> 14) & 0x3fff)];
    }
    if (tipo === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  }
  return null;
}

/** Caminho servido ("/atividades/x.webp") → arquivo em public. */
const arquivo = (src) => join(raiz, "public", src.replace(/^\//, ""));

/** O arquivo existe? Se `largura` e `altura` vierem, confere a proporção (o que reserva o espaço na página). */
function confereArquivo(onde, src, largura, altura) {
  if (!src) return erro(onde, "caminho vazio");
  const caminho = arquivo(src);
  if (!existsSync(caminho)) return erro(onde, `arquivo não existe: public${src}`);
  if (largura === undefined || altura === undefined) return;
  const real = medidas(caminho);
  if (!real) return erro(onde, `public${src} não é um WebP legível`);
  const [w, h] = real;
  if (Math.abs(w / h - largura / altura) > 0.01 * (largura / altura))
    erro(onde, `public${src} tem ${w}×${h}, mas o dado diz ${largura}×${altura} (proporção diferente)`);
}

// ---------- Texto ----------

/** Chaves que guardam caminho, endereço ou código, não texto corrido. */
const NAO_E_TEXTO = new Set(["src", "slug", "frente", "relacionadas", "email", "curriculo"]);

const REGRAS = [
  [/"/, "aspas retas (use “assim”)"],
  [/'/, "apóstrofo reto (use ’, como em d’água)"],
  [/ - /, "hífen solto no lugar de travessão (use —)"],
  [/\.\.\./, "três pontos (use as reticências, …)"],
  [/\b(19|20)\d{2}-(19|20)?\d{2}\b/, "intervalo com hífen (use a meia-risca: 2023–2025)"],
  [/ {2}/, "espaço duplo"],
  [/ [,.;]/, "espaço antes da pontuação"],
];

/** Pedaço do texto em volta do problema, para achar no arquivo. */
function trecho(texto, padrao) {
  const i = Math.max(0, texto.search(padrao));
  return `${i > 25 ? "…" : ""}${texto.slice(Math.max(0, i - 25), i + 30)}${i + 30 < texto.length ? "…" : ""}`;
}

/** Percorre os dados e confere cada texto. */
function confereTextos(valor, onde) {
  if (typeof valor === "string") {
    if (valor.includes("://")) return;
    for (const [padrao, problema] of REGRAS) if (padrao.test(valor)) erro(onde, `${problema}: “${trecho(valor, padrao)}”`);
    const abertos = (valor.match(/\[/g) ?? []).length;
    const fechados = (valor.match(/\]/g) ?? []).length;
    if (abertos !== fechados) erro(onde, `colchete sem par: o campo pendente apareceria no site: “${trecho(valor, /[[\]]/)}”`);
    return;
  }
  if (Array.isArray(valor)) return valor.forEach((v, i) => confereTextos(v, `${onde}[${i}]`));
  if (valor && typeof valor === "object")
    for (const [chave, v] of Object.entries(valor)) if (!NAO_E_TEXTO.has(chave)) confereTextos(v, `${onde}.${chave}`);
}

/**
 * Pendente no meio de um parágrafo não some em produção (só campos inteiros e
 * itens de lista somem): nesses campos, o colchete tem de envolver o texto todo.
 */
function conferePendenteInteiro(onde, texto) {
  if (/\[[^[\]]+\]/.test(texto) && !/^\[[^[\]]+\]$/.test(texto))
    erro(onde, `pendente no meio do texto apareceria com colchetes no site: “${trecho(texto, /\[/)}”`);
}

/** Texto alternativo e legenda: os dois preenchidos e diferentes. */
function confereAltELegenda(onde, alt, legenda) {
  const limpo = (t) => (t ?? "").trim().toLowerCase().replace(/[.\s]+$/, "");
  if (!limpo(alt)) erro(onde, "imagem sem texto alternativo (alt)");
  if (!limpo(legenda)) erro(onde, "imagem sem legenda");
  if (limpo(alt) && limpo(alt) === limpo(legenda)) erro(onde, "alt igual à legenda: o alt descreve a imagem, a legenda diz o que ela mostra");
}

// ---------- Atividades ----------

const FRENTES = new Set(frentes.map((f) => f.id));
const SITUACOES = new Set(["Entregue", "Em uso", "Em andamento", "Em desenvolvimento", "Em homologação"]);
const ATUACOES = new Set(["Autoria", "Execução", "Participação", "Manutenção", "Apoio"]);
const OBRIGATORIOS = ["slug", "titulo", "frente", "resumo", "periodo", "situacao", "atuacao", "descricao", "papel"];

const slugs = new Set(atividades.map((a) => a.slug));
const vistos = new Set();

for (const a of atividades) {
  const onde = `atividades.ts › ${a.slug || "(sem slug)"}`;
  for (const campo of OBRIGATORIOS) if (!a[campo] || !String(a[campo]).trim()) erro(onde, `campo obrigatório vazio: ${campo}`);
  if (!Array.isArray(a.entregas) || a.entregas.length === 0) erro(onde, "sem entregas");
  if (!Array.isArray(a.ferramentas) || a.ferramentas.length === 0) erro(onde, "sem ferramentas");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.slug)) erro(onde, "slug com caractere fora de a-z, 0-9 e hífen");
  if (vistos.has(a.slug)) erro(onde, "slug repetido: duas atividades no mesmo endereço");
  vistos.add(a.slug);
  if (!FRENTES.has(a.frente)) erro(onde, `frente desconhecida: ${a.frente}`);
  if (!SITUACOES.has(a.situacao)) erro(onde, `situação desconhecida: ${a.situacao}`);
  if (!ATUACOES.has(a.atuacao)) erro(onde, `atuação desconhecida: ${a.atuacao}`);
  if (a.continuidade && !["Em andamento", "Em desenvolvimento", "Em homologação"].includes(a.situacao))
    erro(onde, "continuidade numa atividade que não está em curso: ela não aparece em “Em andamento”");
  for (const campo of ["titulo", "resumo", "periodo", "descricao", "papel", "setor", "continuidade"])
    if (a[campo]) conferePendenteInteiro(`${onde} › ${campo}`, a[campo]);

  (a.imagens ?? []).forEach((img, i) => {
    const aqui = `${onde} › imagens[${i}]`;
    if (!img.src.startsWith(`/atividades/${a.slug}/`)) erro(aqui, `a imagem precisa ficar em public/atividades/${a.slug}/`);
    confereArquivo(aqui, img.src, img.largura, img.altura);
    confereAltELegenda(aqui, img.alt, img.legenda);
  });
  if ((a.imagens ?? []).length > 0) confereArquivo(`${onde} › miniatura do índice`, `/atividades/${a.slug}/miniatura.webp`);

  for (const r of a.relacionadas ?? []) {
    if (!slugs.has(r)) erro(`${onde} › relacionadas`, `aponta para “${r}”, que não existe`);
    if (r === a.slug) erro(`${onde} › relacionadas`, "a atividade aponta para ela mesma");
  }

  if (a.focoCapa !== undefined && (a.focoCapa < 0 || a.focoCapa > 100)) erro(`${onde} › focoCapa`, "vai de 0 (topo) a 100 (base)");

  confereTextos(a, onde);
}
frentes.forEach((f, i) => confereTextos(f, `atividades.ts › frentes[${i}]`));
confereTextos(perfil, "perfil.ts › perfil");
perfil.apresentacao.forEach((p, i) => conferePendenteInteiro(`perfil.ts › perfil.apresentacao[${i}]`, p));
conferePendenteInteiro("perfil.ts › perfil.titulo", perfil.titulo);
conferePendenteInteiro("perfil.ts › perfil.chamada", perfil.chamada);

// ---------- Nada sem tratamento em public/ ----------

/** Todos os arquivos de uma pasta, recursivamente. */
function arquivosEm(pasta) {
  if (!existsSync(pasta)) return [];
  return readdirSync(pasta).flatMap((nome) => {
    const caminho = join(pasta, nome);
    return statSync(caminho).isDirectory() ? arquivosEm(caminho) : [caminho];
  });
}

const usados = new Set(
  atividades.flatMap((a) =>
    (a.imagens ?? []).length ? [...a.imagens.map((i) => i.src), `/atividades/${a.slug}/miniatura.webp`] : [],
  ),
);
// A única exceção: o relatório formal assinado (perfil.relatorioFormal), um PDF
// que vai como está. Confere que é PDF e que o tamanho do botão bate com o arquivo.
const formal = perfil.relatorioFormal;
const ondeFormal = "perfil.ts › perfil.relatorioFormal";
if (!existsSync(arquivo(formal.arquivo))) {
  erro(ondeFormal, `arquivo não existe: public${formal.arquivo}`);
} else {
  const bytes = readFileSync(arquivo(formal.arquivo));
  if (bytes.subarray(0, 5).toString("latin1") !== "%PDF-") erro(ondeFormal, `public${formal.arquivo} não é um PDF`);
  const real = `${(bytes.length / 1048576).toFixed(1).replace(".", ",")} MB`;
  if (formal.tamanho !== real)
    erro(ondeFormal, `o botão diz ${formal.tamanho}, mas public${formal.arquivo} tem ${real}: corrija o tamanho`);
}

for (const caminho of arquivosEm(join(raiz, "public"))) {
  const servido = `/${relative(join(raiz, "public"), caminho).split("\\").join("/")}`;
  if (servido === formal.arquivo) continue;
  if (!servido.startsWith("/atividades/"))
    erro(`public${servido}`, "arquivo fora de public/atividades/: tudo em public/ fica acessível por endereço");
  else if (!servido.endsWith(".webp"))
    erro(`public${servido}`, "só imagens tratadas em WebP vão para public/; originais e textos ficam em material/");
  else if (!usados.has(servido))
    erro(`public${servido}`, "imagem que nenhuma atividade usa: tire de public/ (pode estar sem tratamento)");
}

// ---------- Resultado ----------

const pendentes = contarPendencias() + contarPendencias(perfil);
const resumo = `${atividades.length} atividades, ${atividades.reduce((n, a) => n + (a.imagens?.length ?? 0), 0)} imagens`;
if (erros.length === 0) {
  console.log(`verificar: tudo certo (${resumo}; ${pendentes} campos pendentes, que não aparecem no site publicado).`);
} else {
  console.error(`verificar: ${erros.length} ${erros.length === 1 ? "problema" : "problemas"} (${resumo}):\n`);
  for (const { onde, problema } of erros) console.error(`  ${onde}\n    ${problema}\n`);
  console.error("Corrija e rode de novo: npm run verificar");
  process.exit(1);
}
