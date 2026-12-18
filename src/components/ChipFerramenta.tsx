import { Texto } from "@/components/Texto";

/** Etiqueta de ferramenta: só o nome, em mono. Um nome pendente "[…]" aparece destacado. */
export function ChipFerramenta({ nome }: { nome: string }) {
  return (
    <span className="ferramenta-chip">
      <Texto>{nome}</Texto>
    </span>
  );
}

/** Lista de etiquetas de ferramenta, como aparece nos cartões e na ficha. */
export function ListaFerramentas({ nomes, className = "" }: { nomes: string[]; className?: string }) {
  if (nomes.length === 0) return null;
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label="Ferramentas">
      {nomes.map((f) => (
        <li key={f} className="flex">
          <ChipFerramenta nome={f} />
        </li>
      ))}
    </ul>
  );
}
