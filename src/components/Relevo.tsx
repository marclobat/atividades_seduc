/**
 * Curvas de nível. Gera um relevo sintético (soma de gaussianas) a partir de
 * uma semente e extrai as isolinhas com marching squares, de modo que as
 * curvas nunca se cruzam, como numa carta topográfica de verdade. Cada quinta
 * curva é "mestra" (traço mais grosso).
 *
 * O relevo é um só, desenhado uma vez por página em <RelevoDefs /> (no
 * layout). Cada cartão do catálogo mostra um trecho diferente dele com
 * <Trecho semente="slug" />, e a abertura e o contato mostram o relevo inteiro
 * com <RelevoInteiro />. A cor das curvas é a cor do texto (`currentColor`).
 */

import { aleatorio, ALTURA, curvas, hash, LARGURA, TRECHO_A, TRECHO_L } from "@/lib/relevo";

/** Define o relevo uma vez na página. Vai no layout. */
export function RelevoDefs() {
  const { comuns, mestras } = curvas();
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <g id="relevo" fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
          <path d={comuns} strokeWidth={1} vectorEffect="non-scaling-stroke" />
          <path d={mestras} strokeWidth={1.8} vectorEffect="non-scaling-stroke" />
        </g>
      </defs>
    </svg>
  );
}

/**
 * Um trecho do relevo, escolhido pela semente: o mesmo projeto mostra sempre o mesmo trecho.
 * `janela` aumenta a área mostrada, e com ela a quantidade de curvas.
 */
export function Trecho({
  semente,
  className = "",
  janela = 1,
}: {
  semente: string;
  className?: string;
  janela?: number;
}) {
  const rnd = aleatorio(hash(semente));
  const largura = TRECHO_L * janela;
  const altura = TRECHO_A * janela;
  const x = Math.round(rnd() * (LARGURA - largura));
  const y = Math.round(rnd() * (ALTURA - altura));
  return (
    <svg
      className={className}
      viewBox={`${x} ${y} ${largura} ${altura}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <use href="#relevo" />
    </svg>
  );
}

/** O relevo inteiro, como fundo de uma seção. */
export function RelevoInteiro({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${LARGURA} ${ALTURA}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <use href="#relevo" />
    </svg>
  );
}
