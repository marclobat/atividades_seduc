/**
 * Quem assina o relatório e o link para o currículo. Valor entre colchetes,
 * "[assim]", ainda espera a confirmação do Márcio: aparece destacado em
 * desenvolvimento e some no build de produção.
 */

export const perfil = {
  nome: "Márcio Lobato",
  /** Cargo na capa ("analista de dados na GETAG/DETIN"). */
  cargo: "Analista de Dados",
  orgao: "SEDUC-AM",
  setor: "GETAG/DETIN",
  periodo: "2023–2026",
  /** Título do relatório, na capa e na aba do navegador. */
  titulo: "Atividades que fiz na SEDUC-AM",
  /** Frase depois do cargo, na capa: o período do relatório é o tempo na Secretaria. */
  chamada: "Tudo o que fiz desde que entrei na Secretaria, em 2023.",
  /** Abertura do relatório, escrita para o diretor. */
  apresentacao: [
    "Este relatório reúne o que fiz na GETAG/DETIN desde 2023: a base geográfica das escolas, os mapas e as plantas da Secretaria, os painéis que as áreas usam para acompanhar programas e planos, e os sistemas que desenvolvo ou mantenho.",
    "Cada atividade traz o que é, o que eu fiz, o que foi entregue e a situação de hoje. Os prints de painéis e sistemas estão com dados fictícios.",
  ],
  /** Endereço do currículo publicado, sem https:// */
  curriculo: "marcio-lobato.vercel.app",
  /**
   * Relatório formal, assinado no gov.br, em public/. Vai como está: regravar ou
   * comprimir o PDF quebra a assinatura. O tamanho aparece no botão da capa e o
   * verificador confere com o arquivo (em MB de 1.048.576 bytes, uma casa).
   */
  relatorioFormal: { arquivo: "/documentos/relatorio-de-atividades-marcio-lobato.pdf", tamanho: "3,7 MB" },
};
