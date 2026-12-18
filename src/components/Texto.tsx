import { Fragment } from "react";

import { PADRAO_PENDENTE } from "@/lib/pendentes";

/** Número seguido de unidade ("5.010,90 m²", "386 mil", "12 p.p."). */
const NUMERO_E_UNIDADE = /(\d) (?=(?:m²|km²|km|m|ha|mil|milhões|%|p\.p\.)(?![\p{L}\d]))/gu;

/** Cola número e unidade com espaço inseguível, para não se separarem na quebra de linha. */
export function tipografar(texto: string): string {
  return texto.replace(NUMERO_E_UNIDADE, "$1\u00a0");
}

/** Sigla com hífen ("SEDUC-AM", "CDE-01"), que não pode partir no hífen. */
const SIGLA_COM_HIFEN = /([\p{Lu}\d]{2,}-[\p{Lu}\d]{2,})/u;

/** Trecho comum: siglas com hífen ficam numa peça só. */
function Trecho({ texto }: { texto: string }) {
  const partes = texto.split(SIGLA_COM_HIFEN);
  if (partes.length === 1) return <>{texto}</>;
  return (
    <>
      {partes.map((parte, i) =>
        i % 2 === 1 ? (
          <span key={i} className="whitespace-nowrap">
            {parte}
          </span>
        ) : (
          <Fragment key={i}>{parte}</Fragment>
        ),
      )}
    </>
  );
}

/**
 * Exibe um texto do conteúdo: destaca os trechos pendentes "[…]", para que
 * fique evidente na página o que ainda falta preencher, e acerta a tipografia
 * (número e unidade juntos, sigla com hífen inteira). Renderize as strings de
 * conteúdo com ele.
 */
export function Texto({ children }: { children: string }) {
  const partes = tipografar(children).split(new RegExp(`(${PADRAO_PENDENTE.source})`, "g"));
  return (
    <>
      {partes.map((parte, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="pendente" title="Campo a confirmar em src/data/atividades.ts ou perfil.ts">
            {parte}
          </mark>
        ) : (
          <Trecho key={i} texto={parte} />
        ),
      )}
    </>
  );
}
