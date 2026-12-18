import { Fragment, type HTMLAttributes } from "react";

import { Texto } from "@/components/Texto";

/** Um item da lista: o texto, ou o texto com uma classe (cor de destaque, por exemplo). */
export type ItemSeparado = string | { texto: string; className?: string };

/** Até este tamanho, o item não se parte na quebra de linha (datas, siglas, coordenadas). */
const CURTO = 28;

const textoDo = (i: ItemSeparado) => (typeof i === "string" ? i : i.texto);

/**
 * Lista separada por "·", como "Atividade 13 · Painéis de gestão · 2025". Itens vazios
 * ("" ou false) somem com o separador. A linha só quebra entre itens, e o "·" que
 * cairia no começo de uma linha fica escondido (CSS em `.separados`): o ponto nunca
 * abre nem fecha uma linha. Item curto não se parte; item longo quebra por dentro.
 * Cada item passa por `Texto` (destaque dos pendentes, número e unidade juntos).
 */
export function Separados({
  itens,
  as: Tag = "p",
  className = "",
  ...resto
}: {
  itens: (ItemSeparado | false | null | undefined)[];
  as?: "p" | "span" | "div";
} & HTMLAttributes<HTMLElement>) {
  const visiveis = itens.filter((i): i is ItemSeparado => Boolean(i) && textoDo(i as ItemSeparado) !== "");

  return (
    <Tag className={`separados ${className}`} {...resto}>
      <span className="separados__lista">
        {visiveis.map((i, n) => {
          const texto = textoDo(i);
          const classe = [
            "separados__item",
            texto.length <= CURTO ? "separados__item--curto" : "",
            typeof i === "string" ? "" : (i.className ?? ""),
          ].join(" ");
          return (
            <Fragment key={n}>
              <span className={classe}>
                <span className="separados__texto">
                  <Texto>{texto}</Texto>
                </span>
              </span>
            </Fragment>
          );
        })}
      </span>
    </Tag>
  );
}
