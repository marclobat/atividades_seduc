import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "BI Dados Educacionais",
  categoria: "bi",
  periodo: "2025",
  atuacao: "apoio",
  papel: "Processei os dados educacionais que alimentam o painel.",
  descricao:
    "O painel reúne indicadores sobre alunos e escolas da capital e do interior. Entre os dados disponíveis estão IDEB, localização e identificação de gestores, com filtros para explorar as informações.",
  itemRelatorio: "2.17",
  imagens: [],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
