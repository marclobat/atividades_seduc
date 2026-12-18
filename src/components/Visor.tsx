"use client";

import { Minus, Plus, X } from "lucide-react";
import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from "react";

const limita = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Barra com o maior valor redondo (1, 2 ou 5 vezes uma potência de 10) que cabe em `max` pixels. */
export function desenhaEscala(barra: HTMLElement, valor: HTMLElement, metrosPorPixel: number, max: number) {
  const alvo = metrosPorPixel * max;
  const base = 10 ** Math.floor(Math.log10(alvo));
  const metros = [5, 2, 1].map((n) => n * base).find((v) => v <= alvo) ?? base;
  barra.style.width = `${metros / metrosPorPixel}px`;
  valor.textContent =
    metros >= 1000 ? `${(metros / 1000).toLocaleString("pt-BR")} km` : `${metros.toLocaleString("pt-BR")} m`;
}

/** Escala gráfica do site, com a largura calculada para a aproximação do momento. */
export function EscalaViva({
  barra,
  valor,
  hidden,
}: {
  barra: Ref<HTMLSpanElement>;
  valor: Ref<HTMLSpanElement>;
  hidden?: boolean;
}) {
  return (
    <span className="visor__escala" aria-hidden="true" hidden={hidden}>
      <span ref={barra} className="escala">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="visor__valores">
        <span>0</span>
        <span ref={valor} />
      </span>
    </span>
  );
}

export interface ImagemDoVisor {
  src: string;
  alt: string;
  largura: number;
  altura: number;
  /** Largura do terreno que a imagem cobre, em metros: liga a escala gráfica. */
  metros?: number;
}

export interface ControleDoVisor {
  abrir: (imagem: ImagemDoVisor) => void;
}

/** Dois toques seguidos: no máximo este intervalo (ms) e esta distância (px) entre eles. */
const DUPLO_TOQUE = { ms: 320, px: 32 };

/**
 * Visor de imagem em tela cheia, num <dialog> nativo: arrastar, pinça, roda do
 * mouse, dois toques (aproxima ali, ou volta à imagem inteira), teclado (setas,
 * + e −) e os botões Afastar e Aproximar. Usado pela ampliação das figuras e
 * pelo "Ampliar" da descida de mapas. Num celular em pé, a imagem deitada já
 * abre aproximada, para dar para ler; o botão de fechar também fica embaixo,
 * ao alcance do polegar. Abre por `ref.current.abrir(imagem)`.
 */
export function Visor({ ref, rotulo, titulo }: { ref: Ref<ControleDoVisor>; rotulo: string; titulo: ReactNode }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const foto = useRef<HTMLImageElement>(null);
  const barra = useRef<HTMLSpanElement>(null);
  const valor = useRef<HTMLSpanElement>(null);
  const [comEscala, setComEscala] = useState(false);
  /** l, a: tamanho da imagem; k: aproximação; min: imagem inteira; x, y: canto na tela. */
  const vista = useRef({ l: 1, a: 1, metros: 0, k: 1, min: 1, x: 0, y: 0 });
  const dedos = useRef(new Map<number, { x: number; y: number }>());
  const toque = useRef({ x: 0, y: 0, moveu: false, varios: false, ultimo: { t: 0, x: 0, y: 0 } });

  function aplica() {
    const elArea = area.current;
    const img = foto.current;
    if (!elArea || !img) return;
    const v = vista.current;
    const [vl, va] = [elArea.clientWidth, elArea.clientHeight];
    const l = v.l * v.k;
    const a = v.a * v.k;
    v.x = l <= vl ? (vl - l) / 2 : limita(v.x, vl - l, 0);
    v.y = a <= va ? (va - a) / 2 : limita(v.y, va - a, 0);
    img.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.k})`;
    if (v.metros && barra.current && valor.current) {
      desenhaEscala(barra.current, valor.current, v.metros / l, innerWidth < 700 ? 90 : 180);
    }
  }

  /** Aproxima (fator > 1) ou afasta em volta de um ponto da área; sem ponto, o centro. */
  function aproxima(fator: number, px?: number, py?: number) {
    const elArea = area.current;
    if (!elArea) return;
    const v = vista.current;
    const [cx, cy] = [px ?? elArea.clientWidth / 2, py ?? elArea.clientHeight / 2];
    const k = limita(v.k * fator, v.min, Math.max(v.min * 8, 2));
    v.x = cx - ((cx - v.x) * k) / v.k;
    v.y = cy - ((cy - v.y) * k) / v.k;
    v.k = k;
    aplica();
  }

  /** Dois toques: da imagem inteira, aproxima no ponto; aproximada, volta à imagem inteira. */
  function alterna(px: number, py: number) {
    const v = vista.current;
    const img = foto.current;
    if (!img) return;
    img.style.transition = "transform 200ms var(--ease)";
    setTimeout(() => {
      img.style.transition = "";
    }, 220);
    if (v.k > v.min * 1.05) aproxima(v.min / v.k);
    else aproxima(2.5, px, py);
  }

  useImperativeHandle(ref, () => ({
    abrir(imagem) {
      const elArea = area.current;
      const img = foto.current;
      if (!elArea || !img || !dialogo.current) return;
      // Aberto pelo teclado, o foco vai para a imagem (setas e + e −); pelo toque, fica no botão de fechar.
      const peloTeclado = document.activeElement?.matches(":focus-visible") ?? false;
      img.src = imagem.src;
      img.alt = imagem.alt;
      img.width = imagem.largura;
      img.height = imagem.altura;
      setComEscala(Boolean(imagem.metros));
      dialogo.current.showModal();
      const v = vista.current;
      Object.assign(v, { l: imagem.largura, a: imagem.altura, metros: imagem.metros ?? 0 });
      const [vl, va] = [elArea.clientWidth, elArea.clientHeight];
      v.min = Math.min(vl / imagem.largura, va / imagem.altura);
      // Celular em pé e imagem deitada: inteira, ela vira uma tira. Abre com o dobro, no centro.
      const deitada = imagem.largura / imagem.altura > vl / va && vl < 700;
      v.k = deitada ? Math.min(v.min * 2, va / imagem.altura) : v.min;
      v.x = (vl - imagem.largura * v.k) / 2;
      v.y = (va - imagem.altura * v.k) / 2;
      aplica();
      if (peloTeclado) elArea.focus({ preventScroll: true });
    },
  }));

  useEffect(() => {
    const elArea = area.current;
    if (!elArea) return;
    // A roda aproxima em vez de rolar a página: precisa de um ouvinte que não seja passivo.
    const roda = (ev: WheelEvent) => {
      ev.preventDefault();
      const r = elArea.getBoundingClientRect();
      aproxima(Math.exp(-ev.deltaY * 0.0015), ev.clientX - r.left, ev.clientY - r.top);
    };
    const ajusta = () => {
      if (!dialogo.current?.open) return;
      const v = vista.current;
      v.min = Math.min(elArea.clientWidth / v.l, elArea.clientHeight / v.a);
      v.k = Math.max(v.k, v.min);
      aplica();
    };
    elArea.addEventListener("wheel", roda, { passive: false });
    addEventListener("resize", ajusta);
    return () => {
      elArea.removeEventListener("wheel", roda);
      removeEventListener("resize", ajusta);
    };
    // As funções do visor só leem refs, então valem as da primeira renderização.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function aoApertar(ev: PointerEvent<HTMLDivElement>) {
    ev.currentTarget.setPointerCapture(ev.pointerId);
    if (dedos.current.size === 0) Object.assign(toque.current, { x: ev.clientX, y: ev.clientY, moveu: false, varios: false });
    else toque.current.varios = true;
    dedos.current.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
  }
  function aoMover(ev: PointerEvent<HTMLDivElement>) {
    const antes = dedos.current.get(ev.pointerId);
    if (!antes) return;
    const agora = { x: ev.clientX, y: ev.clientY };
    if (Math.hypot(agora.x - toque.current.x, agora.y - toque.current.y) > 8) toque.current.moveu = true;
    const outro = [...dedos.current].find(([id]) => id !== ev.pointerId)?.[1];
    if (outro) {
      // Pinça: aproxima pela distância entre os dois dedos, em volta do meio deles.
      const r = ev.currentTarget.getBoundingClientRect();
      const distancia = (p: { x: number; y: number }) => Math.max(1, Math.hypot(p.x - outro.x, p.y - outro.y));
      aproxima(distancia(agora) / distancia(antes), (agora.x + outro.x) / 2 - r.left, (agora.y + outro.y) / 2 - r.top);
    } else {
      vista.current.x += agora.x - antes.x;
      vista.current.y += agora.y - antes.y;
      aplica();
    }
    dedos.current.set(ev.pointerId, agora);
  }
  function aoSoltar(ev: PointerEvent<HTMLDivElement>) {
    if (!dedos.current.delete(ev.pointerId) || dedos.current.size > 0) return;
    const t = toque.current;
    if (t.moveu || t.varios || ev.type === "pointercancel") return;
    const agora = performance.now();
    const { ultimo } = t;
    if (agora - ultimo.t < DUPLO_TOQUE.ms && Math.hypot(ev.clientX - ultimo.x, ev.clientY - ultimo.y) < DUPLO_TOQUE.px) {
      const r = ev.currentTarget.getBoundingClientRect();
      alterna(ev.clientX - r.left, ev.clientY - r.top);
      t.ultimo = { t: 0, x: 0, y: 0 };
    } else t.ultimo = { t: agora, x: ev.clientX, y: ev.clientY };
  }
  function aoTeclar(ev: KeyboardEvent<HTMLDivElement>) {
    const setas: Record<string, [number, number]> = {
      ArrowLeft: [80, 0],
      ArrowRight: [-80, 0],
      ArrowUp: [0, 80],
      ArrowDown: [0, -80],
    };
    const passo = setas[ev.key];
    if (passo) {
      vista.current.x += passo[0];
      vista.current.y += passo[1];
      aplica();
    } else if (ev.key === "+" || ev.key === "=") aproxima(1.5);
    else if (ev.key === "-") aproxima(1 / 1.5);
    else return;
    ev.preventDefault();
  }

  const fechar = () => dialogo.current?.close();

  return (
    <dialog
      ref={dialogo}
      className="ampliacao"
      aria-label={rotulo}
      onClose={() => dedos.current.clear()}
      onClick={(e) => {
        if (e.target === e.currentTarget) fechar();
      }}
    >
      <div className="visor">
        <div className="wrap wrap--largo visor__topo">
          <div className="min-w-0">{titulo}</div>
          <button type="button" className="btn btn--icone shrink-0" onClick={fechar} aria-label="Fechar a imagem">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div
          ref={area}
          className="visor__area"
          tabIndex={0}
          role="group"
          aria-label="Imagem ampliada. Use as setas para mover e as teclas mais e menos para aproximar."
          onPointerDown={aoApertar}
          onPointerMove={aoMover}
          onPointerUp={aoSoltar}
          onPointerCancel={aoSoltar}
          onKeyDown={aoTeclar}
        >
          {/* <img> comum: o visor troca o src na hora de abrir e aproxima com transform. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={foto} alt="" draggable={false} decoding="async" />
        </div>
        <div className="wrap wrap--largo visor__pe">
          <EscalaViva barra={barra} valor={valor} hidden={!comEscala} />
          <div className="visor__botoes">
            <button type="button" className="btn btn--contorno" onClick={() => aproxima(1 / 1.5)}>
              <Minus className="size-4 sm:hidden" aria-hidden="true" />
              <span className="max-sm:sr-only">Afastar</span>
            </button>
            <button type="button" className="btn btn--contorno" onClick={() => aproxima(1.5)}>
              <Plus className="size-4 sm:hidden" aria-hidden="true" />
              <span className="max-sm:sr-only">Aproximar</span>
            </button>
            <button type="button" className="btn btn--cheio lg:hidden" onClick={fechar}>
              Fechar
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
