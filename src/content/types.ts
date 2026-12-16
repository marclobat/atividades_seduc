export const CATEGORIAS = [
  "sistemas",
  "geoprocessamento",
  "bi",
  "cartografia",
] as const;

export type Categoria = (typeof CATEGORIAS)[number];

export const TIPOS_ATUACAO = [
  "autoria",
  "execucao",
  "participacao",
  "manutencao",
  "apoio",
] as const;

export type TipoAtuacao = (typeof TIPOS_ATUACAO)[number];

export type ImagemAtividade = {
  src: string;
  alt: string;
  legenda?: string;
  width: number;
  height: number;
};

export type RascunhoAtividade = {
  titulo: string;
  categoria: Categoria;
  periodo: string;
  atuacao: TipoAtuacao;
  papel: string;
  descricao: string;
  itemRelatorio?: string;
  setorSolicitante?: string;
  imagens: ImagemAtividade[];
  destaque: boolean;
};

export type Atividade = RascunhoAtividade & {
  /** Derivado do nome do arquivo em src/content/activities/. */
  slug: string;
};
