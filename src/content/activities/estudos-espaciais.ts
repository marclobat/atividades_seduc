import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Estudos Espaciais",
  categoria: "geoprocessamento",
  periodo: "2025",
  atuacao: "participacao",
  papel: "Participei da análise de cobertura vegetal e áreas verdes de três unidades escolares.",
  descricao:
    "O estudo levantou a cobertura vegetal e as áreas verdes de três escolas estaduais. Os registros foram validados, comparados e integrados à base geoespacial do GeoServer.",
  itemRelatorio: "2.14",
  imagens: [],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
