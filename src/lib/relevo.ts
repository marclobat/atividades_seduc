/**
 * Relevo sintético das curvas de nível, sem React: soma de gaussianas a partir
 * de uma semente, com as isolinhas extraídas por marching squares. Usado por
 * components/Relevo.tsx e por scripts/gerar-imagens-de-compartilhar.mjs, que
 * desenha o mesmo relevo nas imagens dos links.
 */

export const LARGURA = 1600;
export const ALTURA = 1000;
const COLUNAS = 128;
const LINHAS = 80;
const NIVEIS = 16;
const SEMENTE = 20260317;

/** Janela de cada trecho, em unidades do relevo. */
export const TRECHO_L = 420;
export const TRECHO_A = 270;

export function aleatorio(semente: number) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gerarRelevo(semente: number) {
  const rnd = aleatorio(semente);
  const morros = Array.from({ length: 16 + Math.floor(rnd() * 5) }, () => ({
    x: rnd() * LARGURA,
    y: rnd() * ALTURA,
    sx: 70 + rnd() * 170,
    sy: 60 + rnd() * 140,
    h: (rnd() < 0.25 ? -0.6 : 1) * (0.5 + rnd()),
  }));
  const fase = rnd() * Math.PI * 2;

  const valores = new Float64Array((COLUNAS + 1) * (LINHAS + 1));
  let min = Infinity;
  let max = -Infinity;
  for (let j = 0; j <= LINHAS; j++) {
    for (let i = 0; i <= COLUNAS; i++) {
      const x = (i / COLUNAS) * LARGURA;
      const y = (j / LINHAS) * ALTURA;
      let v = 0.12 * Math.sin(x / 140 + fase) * Math.cos(y / 110 - fase);
      for (const m of morros) {
        const dx = (x - m.x) / m.sx;
        const dy = (y - m.y) / m.sy;
        v += m.h * Math.exp(-(dx * dx + dy * dy) / 2);
      }
      valores[j * (COLUNAS + 1) + i] = v;
      if (v < min) min = v;
      if (v > max) max = v;
    }
  }
  return { valores, min, max };
}

function isolinhas(valores: Float64Array, nivel: number): string {
  const v = (i: number, j: number) => valores[j * (COLUNAS + 1) + i]!;
  const pontos = new Map<string, [number, number]>();
  const segmentos: [string, string][] = [];
  const vizinhos = new Map<string, number[]>();

  // Ponto de cruzamento da curva numa aresta da grade, identificado pela aresta.
  const cruzamento = (i0: number, j0: number, i1: number, j1: number): string => {
    const id = `${i0},${j0},${i1},${j1}`;
    if (!pontos.has(id)) {
      const a = v(i0, j0);
      const b = v(i1, j1);
      const t = (nivel - a) / (b - a);
      pontos.set(id, [
        ((i0 + (i1 - i0) * t) / COLUNAS) * LARGURA,
        ((j0 + (j1 - j0) * t) / LINHAS) * ALTURA,
      ]);
    }
    return id;
  };
  const ligar = (a: string, b: string) => {
    const k = segmentos.push([a, b]) - 1;
    for (const p of [a, b]) {
      const lista = vizinhos.get(p);
      if (lista) lista.push(k);
      else vizinhos.set(p, [k]);
    }
  };

  for (let j = 0; j < LINHAS; j++) {
    for (let i = 0; i < COLUNAS; i++) {
      const acima = [v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1)].map((x) => x > nivel);
      const [tl, tr, br, bl] = acima;
      const arestas: string[] = [];
      if (tl !== tr) arestas.push(cruzamento(i, j, i + 1, j)); // topo
      if (tr !== br) arestas.push(cruzamento(i + 1, j, i + 1, j + 1)); // direita
      if (br !== bl) arestas.push(cruzamento(i, j + 1, i + 1, j + 1)); // base
      if (bl !== tl) arestas.push(cruzamento(i, j, i, j + 1)); // esquerda

      if (arestas.length === 2) {
        ligar(arestas[0]!, arestas[1]!);
      } else if (arestas.length === 4) {
        // Ponto de sela: o centro da célula decide quais cantos ficam ligados.
        const centro = (v(i, j) + v(i + 1, j) + v(i + 1, j + 1) + v(i, j + 1)) / 4 > nivel;
        const [topo, dir, base, esq] = arestas as [string, string, string, string];
        if (centro === tl) {
          ligar(topo, dir);
          ligar(base, esq);
        } else {
          ligar(topo, esq);
          ligar(dir, base);
        }
      }
    }
  }

  // Encadeia os segmentos em polilinhas contínuas.
  const usado = new Uint8Array(segmentos.length);
  const prolongar = (cadeia: string[]) => {
    for (;;) {
      const ultimo = cadeia[cadeia.length - 1]!;
      const proximo = vizinhos.get(ultimo)?.find((k) => !usado[k]);
      if (proximo === undefined) return;
      usado[proximo] = 1;
      const [a, b] = segmentos[proximo]!;
      cadeia.push(a === ultimo ? b : a);
    }
  };

  const fmt = (id: string) => {
    const [x, y] = pontos.get(id)!;
    return `${Math.round(x)} ${Math.round(y)}`;
  };

  let d = "";
  segmentos.forEach(([a, b], k) => {
    if (usado[k]) return;
    usado[k] = 1;
    const cadeia = [a, b];
    prolongar(cadeia);
    cadeia.reverse();
    prolongar(cadeia);
    // Remove pontos repetidos depois do arredondamento.
    const pts = cadeia.map(fmt).filter((p, i, arr) => i === 0 || p !== arr[i - 1]);
    if (pts.length > 1) d += `M${pts.join("L")}`;
  });
  return d;
}

let cache: { comuns: string; mestras: string } | undefined;

export function curvas() {
  if (cache) return cache;
  const { valores, min, max } = gerarRelevo(SEMENTE);
  const comuns: string[] = [];
  const mestras: string[] = [];
  for (let n = 1; n <= NIVEIS; n++) {
    const nivel = min + ((max - min) * n) / (NIVEIS + 1);
    (n % 5 === 0 ? mestras : comuns).push(isolinhas(valores, nivel));
  }
  cache = { comuns: comuns.join(""), mestras: mestras.join("") };
  return cache;
}

export function hash(texto: string): number {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
