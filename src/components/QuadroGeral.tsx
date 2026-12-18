import { anosDoPeriodo, anosDoRelatorio, atividades, nomeDaFrente, numeroDaAtividade } from "@/data/atividades";

/**
 * O período desenhado: uma casa por ano do relatório, cheia nos anos da
 * atividade. Lida de cima para baixo, a coluna mostra o trabalho passando da
 * base geográfica para os painéis e os sistemas. O texto ao lado diz o mesmo.
 */
function Anos({ periodo, anos }: { periodo: string; anos: number[] }) {
  const [inicio, fim] = anosDoPeriodo(periodo);
  return (
    <span className="anos" aria-hidden="true">
      {anos.map((ano) => (
        <span key={ano} className={ano >= inicio && ano <= fim ? "anos__casa anos__casa--cheia" : "anos__casa"} />
      ))}
    </span>
  );
}

/** Todas as atividades numa tabela, na ordem do relatório. No celular, cada linha vira um bloco. */
export function QuadroGeral() {
  const anos = anosDoRelatorio();
  return (
    <section aria-labelledby="quadro-geral-titulo" id="quadro-geral" className="secao">
      <div className="wrap">
        <h2 id="quadro-geral-titulo" className="titulo-display text-secao">
          Quadro geral
        </h2>
        <p className="mt-3 max-w-medida text-corpo-p text-tinta-2">
          As {atividades.length} atividades, na ordem do relatório. Cada casa do período é um ano, de {anos[0]} a{" "}
          {anos[anos.length - 1]}. O item é o do Relatório Anual GETAG 2025.
        </p>
        <div className="mt-grupo overflow-x-auto">
          <table className="tabela tabela--blocos" aria-labelledby="quadro-geral-titulo">
            <thead>
              <tr>
                <th scope="col">Atividade</th>
                <th scope="col">Frente</th>
                <th scope="col">
                  Período
                  <span className="anos anos--eixo" aria-hidden="true">
                    {anos.map((ano) => (
                      <span key={ano} className="anos__casa">
                        {String(ano).slice(2)}
                      </span>
                    ))}
                  </span>
                </th>
                <th scope="col">Atuação</th>
                <th scope="col">Situação</th>
                <th scope="col">Item no relatório</th>
              </tr>
            </thead>
            <tbody>
              {atividades.map((a) => (
                <tr key={a.slug}>
                  <th scope="row" className="min-w-[260px] !whitespace-normal font-sans !text-corpo-p">
                    <span className="mr-2 font-mono text-meta text-tinta-2">{numeroDaAtividade(a.slug)}</span>
                    <a href={`#${a.slug}`} className="link">
                      {a.titulo}
                    </a>
                  </th>
                  <td data-rotulo="Frente">{nomeDaFrente(a.frente)}</td>
                  <td data-rotulo="Período" className="whitespace-nowrap">
                    <span className="anos__linha">
                      <Anos periodo={a.periodo} anos={anos} />
                      {a.periodo}
                    </span>
                  </td>
                  <td data-rotulo="Atuação">{a.atuacao}</td>
                  <td data-rotulo="Situação">{a.situacao}</td>
                  <td data-rotulo="Item do relatório">{a.itemRelatorio ?? ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
