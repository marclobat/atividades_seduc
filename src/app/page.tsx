import { FileDown } from "lucide-react";
import type { CSSProperties } from "react";

import { BotaoImprimir } from "@/components/BotaoImprimir";
import { Cabecalho } from "@/components/Cabecalho";
import { FolhaAtividade } from "@/components/FolhaAtividade";
import { Pendencias } from "@/components/Pendencias";
import { QuadroDeArticulacao } from "@/components/QuadroDeArticulacao";
import { QuadroGeral } from "@/components/QuadroGeral";
import { RelevoInteiro } from "@/components/Relevo";
import { Rodape } from "@/components/Rodape";
import { Texto } from "@/components/Texto";
import { atividades, atividadesEmCurso, ehPropria, frentes } from "@/data/atividades";
import { perfil } from "@/data/perfil";
import { linkDoCurriculo } from "@/lib/links";

/*
 * O relatório inteiro numa página: a capa com o quadro de articulação (o
 * índice, como o de uma série de cartas), as atividades em sequência, já
 * abertas, agrupadas por frente de trabalho, e o quadro geral em tabela.
 * Identidade do currículo (papel, tinta, verde, ocre, gratícula e curvas de
 * nível), montada como relatório para o diretor.
 */

/** O primeiro print com dados fictícios leva o aviso inteiro; os demais, o curto. */
const primeiraFicticia = atividades.find((a) => a.imagens?.some((i) => i.ficticia))?.slug;

/**
 * A margem da capa, como o rodapé de uma carta: os números do relatório numa
 * linha, contados a partir das atividades.
 */
function Margem() {
  const itens: [number, string][] = [
    [atividades.length, "atividades"],
    [atividades.filter(ehPropria).length, "de autoria ou execução minha"],
    [atividadesEmCurso().length, "seguem em 2027"],
    [frentes.length, "frentes"],
  ];
  return (
    <ul className="capa__margem" aria-label="O relatório em números">
      {itens.map(([n, rotulo]) => (
        <li key={rotulo}>
          <span className="capa__margem-num">{n}</span> {rotulo}
        </li>
      ))}
    </ul>
  );
}

function Capa() {
  const curriculo = linkDoCurriculo();
  return (
    <section aria-labelledby="titulo" id="inicio" className="graticula relative overflow-hidden" data-enter>
      <RelevoInteiro className="relevo-fundo text-[var(--relevo)] opacity-40" />
      <div className="wrap relative pb-bloco pt-abertura">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:items-end lg:gap-14">
          <div className="min-w-0">
            <h1 id="titulo" className="titulo-display capa__titulo" data-entra>
              {perfil.titulo}
            </h1>
            <p className="mt-5 text-corpo font-medium" data-entra style={{ "--i": 1 } as CSSProperties}>
              Relatório de {perfil.nome}, {perfil.cargo.toLowerCase()} na {perfil.setor}.{" "}
              <span className="font-normal text-tinta-2">{perfil.chamada}</span>
            </p>
            <div data-entra style={{ "--i": 1 } as CSSProperties}>
              <Margem />
            </div>
          </div>
          <div className="min-w-0" data-entra style={{ "--i": 2 } as CSSProperties}>
            {perfil.apresentacao.map((p) => (
              <p key={p} className="mb-3 max-w-medida text-corpo-p text-tinta-2 last:mb-0">
                <Texto>{p}</Texto>
              </p>
            ))}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {curriculo && (
                <a href={curriculo} target="_blank" rel="noreferrer" className="btn btn--cheio">
                  Ver o currículo
                </a>
              )}
              <BotaoImprimir />
              {/* Abre numa aba nova, onde o navegador lê, imprime e baixa o PDF. */}
              <a
                href={perfil.relatorioFormal.arquivo}
                target="_blank"
                rel="noreferrer"
                type="application/pdf"
                className="btn btn--contorno max-sm:flex-wrap max-sm:gap-y-1 max-sm:whitespace-normal"
              >
                <FileDown className="size-4 shrink-0" aria-hidden="true" />
                Relatório formal assinado
                <span className="sr-only">, </span>
                <span className="text-tinta-2">PDF, {perfil.relatorioFormal.tamanho}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-bloco" data-entra style={{ "--i": 3 } as CSSProperties}>
          <QuadroDeArticulacao />
        </div>
      </div>
    </section>
  );
}

export default function Relatorio() {
  return (
    <>
      <Cabecalho />
      <main id="conteudo">
        <Capa />
        {frentes.map((f) => {
          const daFrente = atividades.filter((a) => a.frente === f.id);
          return (
            <section key={f.id} id={`frente-${f.id}`} aria-labelledby={`frente-${f.id}-titulo`} className="parte" data-area={f.id}>
              <div className="wrap">
                <header className="parte__cabeca">
                  <h2 id={`frente-${f.id}-titulo`} className="titulo-display parte__titulo">
                    <span className="amostra" aria-hidden="true" />
                    {f.nome}
                  </h2>
                  <p className="parte__texto">
                    {f.descricao} {daFrente.length} atividades.
                  </p>
                </header>
                {daFrente.map((a) => (
                  <FolhaAtividade key={a.slug} atividade={a} avisoCompleto={a.slug === primeiraFicticia} />
                ))}
              </div>
            </section>
          );
        })}
        <QuadroGeral />
      </main>
      <Rodape />
      <Pendencias />
    </>
  );
}
