import Image from "next/image";
import type { CSSProperties } from "react";

import { Trecho } from "@/components/Relevo";
import {
  SIGNIFICADO_DA_ATUACAO,
  atividades,
  ehPropria,
  estaEmCurso,
  frentes,
  numeroDaAtividade,
  type Atuacao,
} from "@/data/atividades";

/**
 * Índice das atividades. O desenho vem do quadro de articulação de uma série
 * de cartas topográficas, mas o nome na página é o que o leitor entende. Cada
 * atividade é uma folha numerada, encostada nas vizinhas, e cada frente de
 * trabalho é uma faixa com a sua cor. A folha mostra
 * a miniatura da imagem da atividade; sem imagem, um trecho das curvas de nível.
 * O número diz de quem é o trabalho: cheio quando é autoria ou execução minha,
 * só com o contorno quando é participação, apoio ou manutenção. O ponto ocre
 * marca o que segue em 2027. Clicar numa folha desce até a atividade (#<slug>).
 */
export function QuadroDeArticulacao() {
  return (
    <nav aria-labelledby="indice-titulo" className="articulacao" id="indice">
      <div className="articulacao__cabeca">
        <h2 id="indice-titulo" className="titulo-display text-titulo">
          Índice das atividades
        </h2>
        <p className="text-corpo-p text-tinta-2">
          Cada quadro é uma atividade, na ordem do relatório. Clique para ir até ela.
        </p>
        <ul className="articulacao__legenda" aria-label="Legenda do quadro">
          <li>
            <span className="folha__num folha__num--propria" aria-hidden="true">
              00
            </span>
            Autoria ou execução minha
          </li>
          <li>
            <span className="folha__num" aria-hidden="true">
              00
            </span>
            Participação, apoio ou manutenção
          </li>
          <li>
            <span className="folha__segue" aria-hidden="true" />
            Segue em 2027
          </li>
        </ul>
        <div className="articulacao__glossario">
          <p className="ficha__rotulo">O que cada atuação quer dizer</p>
          <dl>
            {(Object.keys(SIGNIFICADO_DA_ATUACAO) as Atuacao[]).map((atuacao) => (
              <div key={atuacao}>
                <dt>{atuacao}</dt>
                <dd>{SIGNIFICADO_DA_ATUACAO[atuacao]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {frentes.map((f) => {
        const daFrente = atividades.filter((a) => a.frente === f.id);
        return (
          <div key={f.id} className="articulacao__faixa" data-area={f.id}>
            <a href={`#frente-${f.id}`} className="articulacao__frente">
              <span className="amostra" aria-hidden="true" />
              <span className="link">{f.nome}</span>
              <span className="articulacao__qtd">{daFrente.length} atividades</span>
            </a>
            <ol className="articulacao__folhas">
              {daFrente.map((a) => {
                const temImagem = (a.imagens?.length ?? 0) > 0;
                const propria = ehPropria(a);
                const emCurso = estaEmCurso(a);
                const estilo =
                  a.focoCapa !== undefined ? ({ "--foco-y": `${a.focoCapa}%` } as CSSProperties) : undefined;
                return (
                  <li key={a.slug}>
                    <a href={`#${a.slug}`} className="folha" style={estilo}>
                      <span className="folha__mapa" aria-hidden="true">
                        <Trecho semente={a.slug} className="folha__relevo" />
                        {temImagem && (
                          <Image
                            src={`/atividades/${a.slug}/miniatura.webp`}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 140px, (min-width: 640px) 25vw, 33vw"
                            className="folha__capa"
                          />
                        )}
                        <span className={propria ? "folha__num folha__num--propria" : "folha__num"}>
                          {numeroDaAtividade(a.slug)}
                        </span>
                        {emCurso && <span className="folha__segue" />}
                      </span>
                      <span className="folha__titulo">{a.titulo}</span>
                      <span className="sr-only">{`. ${a.atuacao}${emCurso ? ", segue em 2027" : ""}.`}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        );
      })}
    </nav>
  );
}
