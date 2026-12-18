"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Botão de tema, com borda e o nome do tema para onde vai ("Escuro" ou
 * "Claro"), para ninguém deixar de ver. No celular fica só o ícone.
 *
 * O ícone e o texto saem do CSS (variante `dark:`), pelo `data-theme` que o
 * script do layout põe no <html> antes da primeira pintura: o botão já nasce
 * certo, sem trocar de texto quando o React carrega. A escolha fica salva no
 * navegador.
 */
export function TemaAlternar() {
  function alternar() {
    const raiz = document.documentElement;
    const escuro = raiz.getAttribute("data-theme") !== "dark";
    raiz.setAttribute("data-theme", escuro ? "dark" : "light");
    try {
      localStorage.setItem("tema", escuro ? "escuro" : "claro");
    } catch {
      // Sem armazenamento local: o tema vale só até recarregar a página.
    }
  }

  return (
    <button type="button" onClick={alternar} className="btn btn--tema shrink-0">
      <Moon className="size-4 dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
      <span className="sr-only">Usar o tema </span>
      <span className="max-sm:sr-only">
        <span className="dark:hidden">Escuro</span>
        <span className="hidden dark:inline">Claro</span>
      </span>
    </button>
  );
}
