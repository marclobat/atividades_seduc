import { ListaFerramentas } from "@/components/ChipFerramenta";
import { Figura } from "@/components/Figura";
import { Texto } from "@/components/Texto";
import { ehPropria, numeroDaAtividade, relacionadasDe, type Atividade } from "@/data/atividades";
import { publicavel, semPendentes } from "@/lib/pendentes";

/**
 * Uma atividade do relatório, já aberta. No computador, a ficha fica numa coluna
 * à esquerda e acompanha a leitura; o texto, as figuras e as pranchas ficam à
 * direita. No celular, a ficha vem logo abaixo do título. A âncora é o slug.
 * Sem imagem publicada, o texto vem logo depois do título, sem figura no lugar.
 */
export function FolhaAtividade({
  atividade: a,
  avisoCompleto = false,
}: {
  atividade: Atividade;
  /** O aviso longo de dados fictícios, só no primeiro print fictício do relatório. */
  avisoCompleto?: boolean;
}) {
  const numero = numeroDaAtividade(a.slug);
  const [capa, ...pranchas] = a.imagens ?? [];
  const entregas = semPendentes(a.entregas);
  const ferramentas = semPendentes(a.ferramentas);
  const relacionadas = relacionadasDe(a);
  const propria = ehPropria(a);
  // Período, atuação e situação ficam na linha de dados, embaixo do título: a ficha não repete.
  const ficha: [string, string][] = [
    ...(a.itemRelatorio ? ([["No Relatório Anual GETAG 2025", `item ${a.itemRelatorio}`]] as [string, string][]) : []),
    ...(a.setor && publicavel(a.setor) ? ([["Setor", a.setor]] as [string, string][]) : []),
  ];
  const fig = (n: number) => `Fig. ${numero}.${n}`;

  return (
    <article id={a.slug} aria-labelledby={`${a.slug}-titulo`} className="atividade" data-area={a.frente}>
      <header className="atividade__cabeca">
        <h3 id={`${a.slug}-titulo`} className="titulo-display atividade__titulo">
          <span className={propria ? "folha__num folha__num--propria" : "folha__num"} aria-hidden="true">
            {numero}
          </span>
          <span className="sr-only">Atividade {numero}: </span>
          {a.titulo}
        </h3>
        <p className="atividade__dados">
          <span className={propria ? "atividade__atuacao--propria" : undefined}>{a.atuacao}</span>{" "}
          <span>{a.situacao}</span> <span>{a.periodo}</span>
        </p>
        <p className="mt-3 max-w-medida text-corpo text-tinta-2">
          <Texto>{a.resumo}</Texto>
        </p>
      </header>

      <aside aria-label={`Ficha da atividade ${numero}`} className="atividade__ficha">
        <div className="atividade__ficha-miolo">
          {ficha.length > 0 && (
            <dl className="ficha">
              {ficha.map(([rotulo, valor]) => (
                <div key={rotulo}>
                  <dt>{rotulo}</dt>
                  <dd>
                    <Texto>{valor}</Texto>
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {ferramentas.length > 0 && (
            <div className={ficha.length > 0 ? "mt-5" : "pt-3"}>
              <p className="ficha__rotulo">Ferramentas</p>
              <ListaFerramentas nomes={ferramentas} className="mt-2" />
            </div>
          )}
          {relacionadas.length > 0 && (
            <div className="mt-5">
              <p className="ficha__rotulo">Atividades relacionadas</p>
              <ul className="mt-1">
                {relacionadas.map((r) => (
                  <li key={r.slug}>
                    <a href={`#${r.slug}`} className="ficha__ligada">
                      <span className="font-mono text-meta text-ocre-texto">{numeroDaAtividade(r.slug)}</span>
                      <span className="link">{r.titulo}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </aside>

      <div className="atividade__corpo">
        {capa && <Figura imagem={capa} rotulo={fig(1)} avisoCompleto={avisoCompleto} alturaMaxima="72vh" />}

        <div className="atividade__texto">
          <section aria-label="O que é">
            <h4 className="atividade__sub">O que é</h4>
            <p>
              <Texto>{a.descricao}</Texto>
            </p>
          </section>
          <section aria-label="O que eu fiz" className="atividade__minha">
            <h4 className="atividade__sub">O que eu fiz</h4>
            <p>
              <Texto>{a.papel}</Texto>
            </p>
          </section>
          {entregas.length > 0 && (
            <section aria-label="Entregas">
              <h4 className="atividade__sub">Entregas</h4>
              <ul className="flex flex-col gap-2">
                {entregas.map((e) => (
                  <li key={e} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-ocre" />
                    <Texto>{e}</Texto>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {a.continuidade && publicavel(a.continuidade) && (
            <section aria-label="O que segue" className="atividade__segue">
              <h4 className="atividade__sub">
                <span className="folha__segue" aria-hidden="true" />O que segue em 2027
              </h4>
              <p>
                <Texto>{a.continuidade}</Texto>
              </p>
            </section>
          )}
        </div>

        {pranchas.length > 0 && (
          <div className="atividade__pranchas">
            {pranchas.map((img, i) => (
              <Figura
                key={img.src}
                imagem={img}
                rotulo={fig(i + 2)}
                sizes="(min-width: 1220px) 290px, (min-width: 640px) 45vw, calc(100vw - 40px)"
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
