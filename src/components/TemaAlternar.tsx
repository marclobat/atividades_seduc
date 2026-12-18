"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

type Tema = "light" | "dark";

function lerTema(): Tema {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function assinar(avisar: () => void) {
  const observador = new MutationObserver(avisar);
  observador.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observador.disconnect();
}

/** Botão de tema claro e escuro. A escolha fica salva no navegador. */
export function TemaAlternar() {
  const tema = useSyncExternalStore(assinar, lerTema, () => "light" as Tema);
  const escuro = tema === "dark";

  function alternar() {
    const novo: Tema = escuro ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", novo);
    try {
      localStorage.setItem("tema", novo === "dark" ? "escuro" : "claro");
    } catch {
      // Sem armazenamento local: o tema vale só até recarregar a página.
    }
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-pressed={escuro}
      aria-label="Tema escuro"
      title={escuro ? "Voltar ao tema claro" : "Usar o tema escuro"}
      className="btn btn--icone shrink-0"
    >
      {escuro ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
    </button>
  );
}
