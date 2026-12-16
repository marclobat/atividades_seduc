import { activities } from "@/content";
import { CATEGORIAS, TIPOS_ATUACAO } from "@/content/types";

const categoryLabels = {
  sistemas: "Sistemas",
  geoprocessamento: "Geoprocessamento",
  bi: "Business Intelligence",
  cartografia: "Cartografia",
} as const;

const activityLabels = {
  autoria: "Autoria",
  execucao: "Execução",
  participacao: "Participação",
  manutencao: "Manutenção",
  apoio: "Apoio",
} as const;

export default function Home() {
  const categoryCounts = CATEGORIAS.map((category) => ({
    category,
    count: activities.filter((activity) => activity.categoria === category).length,
  }));

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-12 text-slate-900 sm:px-10">
      <header className="border-b border-slate-200 pb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-blue-900">
          SEDUC-AM · GETAG / DETIN
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Márcio Victor Neves Lobato
        </h1>
        <p className="mt-3 max-w-2xl text-lg leading-7 text-slate-700">
          Portfólio de atividades em geoprocessamento, cartografia, Business Intelligence e sistemas.
        </p>
      </header>

      <section className="mt-8" aria-labelledby="contagem-titulo">
        <h2 id="contagem-titulo" className="text-lg font-semibold">
          Atividades por categoria
        </h2>
        <ul className="mt-3 flex flex-wrap gap-3">
          {categoryCounts.map(({ category, count }) => (
            <li
              className="rounded border border-slate-200 bg-white px-4 py-3 text-sm"
              key={category}
            >
              <span className="font-medium">{categoryLabels[category]}</span>
              <span className="ml-2 text-slate-600">{count}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="exemplos-titulo">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
          <h2 id="exemplos-titulo" className="text-xl font-semibold">
            Atividades de exemplo
          </h2>
          <p className="text-sm text-slate-600">{activities.length} registros carregados</p>
        </div>
        <ul className="divide-y divide-slate-200">
          {activities.map((activity) => (
            <li className="grid gap-3 py-5 sm:grid-cols-[1fr_auto] sm:items-start" key={activity.slug}>
              <div>
                <h3 className="text-lg font-semibold">{activity.titulo}</h3>
                <p className="mt-1 max-w-3xl leading-6 text-slate-700">{activity.papel}</p>
                <p className="mt-2 text-sm text-slate-600">
                  {categoryLabels[activity.categoria]} · {activityLabels[activity.atuacao]}
                  {activity.itemRelatorio ? ` · Item ${activity.itemRelatorio}` : ""}
                </p>
              </div>
              <span className="w-fit rounded bg-slate-100 px-3 py-1 text-sm font-medium text-slate-800">
                {activity.periodo}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-8 border-t border-slate-200 pt-4 text-sm text-slate-600">
        Tipos de atuação disponíveis: {TIPOS_ATUACAO.map((type) => activityLabels[type]).join(", ")}.
      </p>
    </main>
  );
}
