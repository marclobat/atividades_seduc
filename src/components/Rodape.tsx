import { perfil } from "@/data/perfil";
import { linkDoCurriculo } from "@/lib/links";

/** Rodapé do relatório: autoria, órgão, o currículo e o datum. */
export function Rodape() {
  const curriculo = linkDoCurriculo();
  return (
    <footer className="border-t border-linha">
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-6 font-mono text-meta text-tinta-2">
        <span>
          © {new Date().getFullYear()} {perfil.nome}, {perfil.orgao} ({perfil.setor})
        </span>
        {curriculo && (
          <a href={curriculo} target="_blank" rel="noreferrer" className="link">
            Currículo: {perfil.curriculo}
          </a>
        )}
        <span>Datum SIRGAS 2000</span>
      </div>
    </footer>
  );
}
