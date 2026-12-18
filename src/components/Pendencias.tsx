import { contarPendencias } from "@/data/atividades";
import { perfil } from "@/data/perfil";

/** Aviso exibido só em desenvolvimento, enquanto houver campos "[…]" no conteúdo. */
export function Pendencias() {
  if (process.env.NODE_ENV !== "development") return null;
  const total = contarPendencias() + contarPendencias(perfil);
  if (total === 0) return null;
  return (
    <p
      role="status"
      className="fixed bottom-4 left-4 z-30 border border-tinta bg-pendente px-3 py-2 font-mono text-meta text-tinta"
    >
      {total} campos a confirmar em <code>src/data/atividades.ts</code> e <code>perfil.ts</code>
    </p>
  );
}
