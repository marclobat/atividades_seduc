/**
 * Campos pendentes: texto entre colchetes, "[assim]", é informação ainda não
 * confirmada. Em desenvolvimento aparece destacado; no build de produção some.
 * Fica fora de `src/data` para os componentes de cliente não carregarem os dados.
 */

/** Padrão de um campo pendente: texto entre colchetes. */
export const PADRAO_PENDENTE = /\[[^[\]]+\]/g;

/** Verdadeiro se o texto ainda contém algum campo pendente "[…]". */
export function estaPendente(texto: string): boolean {
  return texto.search(PADRAO_PENDENTE) !== -1;
}

/**
 * Itens de lista ainda pendentes aparecem destacados em desenvolvimento e
 * somem no build de produção, para o site publicado nunca mostrar colchetes.
 */
export function semPendentes(itens: string[]): string[] {
  return process.env.NODE_ENV === "production" ? itens.filter((i) => !estaPendente(i)) : itens;
}

/** Campo único: aparece em desenvolvimento e, no build de produção, só se estiver preenchido. */
export function publicavel(texto: string): boolean {
  return process.env.NODE_ENV !== "production" || !estaPendente(texto);
}
