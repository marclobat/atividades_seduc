import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Mapeamento das CDE's e CRE's",
  categoria: "geoprocessamento",
  periodo: "2025",
  atuacao: "participacao",
  papel: "Coletei e consolidei coordenadas das Coordenadorias Distritais e Regionais de Educação para o mapa digital.",
  descricao:
    "A atividade mapeou as Coordenadorias Distritais e Regionais de Educação da capital e do interior. A coleta foi feita pelo KoBo Toolbox, e as coordenadas foram reunidas em um mapa digital para consulta.",
  itemRelatorio: "2.10",
  imagens: [],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
