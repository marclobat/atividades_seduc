import Link from "next/link";

import { RelevoInteiro } from "@/components/Relevo";

export default function NotFound() {
  return (
    <main className="graticula relative grid min-h-screen place-items-center overflow-hidden px-5 text-center">
      <RelevoInteiro className="relevo-fundo text-[var(--relevo)] opacity-50" />
      <div className="relative">
        <p className="font-mono text-meta text-ocre-texto">Erro 404</p>
        <h1 className="titulo-display titulo-pagina mt-4">Fora da área mapeada</h1>
        <p className="mt-4 text-tinta-2">Este endereço não faz parte do relatório.</p>
        <Link href="/" className="btn btn--cheio mt-8">
          Abrir o relatório
        </Link>
      </div>
    </main>
  );
}
