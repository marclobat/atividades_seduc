import { perfil } from "@/data/perfil";
import { estaPendente } from "@/lib/pendentes";

/** Endereço do currículo, só quando já confirmado (sem colchetes). */
export function linkDoCurriculo(): string | undefined {
  return perfil.curriculo && !estaPendente(perfil.curriculo) ? `https://${perfil.curriculo}` : undefined;
}
