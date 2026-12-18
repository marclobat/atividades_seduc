import { TemaAlternar } from "@/components/TemaAlternar";
import { perfil } from "@/data/perfil";
import { linkDoCurriculo } from "@/lib/links";

/**
 * Barra fina e fixa do topo: o nome (volta à capa), o índice, o quadro geral, o
 * currículo e o tema. No celular ficam o índice, o currículo e o tema.
 */
export function Cabecalho() {
  const curriculo = linkDoCurriculo();
  return (
    <header className="topo">
      <a
        href="#conteudo"
        className="sr-only z-50 bg-verde px-4 py-3 text-[var(--sobre-verde)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Pular para o conteúdo
      </a>
      <div className="wrap topo__barra">
        <a href="#inicio" className="topo__marca inline-flex min-h-11 items-center">
          {perfil.nome}
        </a>
        <div className="flex items-center gap-3 sm:gap-6">
          <nav aria-label="Relatório" className="topo__nav flex">
            <a href="#indice" className="link">
              Índice
            </a>
            <a href="#quadro-geral" className="link hidden sm:inline">
              Quadro geral
            </a>
            {curriculo && (
              <a href={curriculo} target="_blank" rel="noreferrer" className="link text-ocre-texto">
                Currículo
              </a>
            )}
          </nav>
          <TemaAlternar />
        </div>
      </div>
    </header>
  );
}
