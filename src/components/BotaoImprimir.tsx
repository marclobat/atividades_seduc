"use client";

/** Abre a impressão do navegador, de onde dá para salvar o relatório em PDF. */
export function BotaoImprimir() {
  return (
    <button type="button" className="btn btn--contorno" onClick={() => window.print()}>
      Imprimir ou salvar em PDF
    </button>
  );
}
