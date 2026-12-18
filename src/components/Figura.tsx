"use client";

import Image from "next/image";
import { useRef } from "react";

import { Separados } from "@/components/Separados";
import { Texto } from "@/components/Texto";
import { Visor, type ControleDoVisor } from "@/components/Visor";
import type { Creditos, ImagemAtividade } from "@/data/atividades";
import { publicavel } from "@/lib/pendentes";

/** Avisos dos prints com dados fictícios: o completo na primeira imagem da página, o curto nas outras. */
const AVISO_CURTO = "Dados fictícios.";
const AVISO_COMPLETO =
  "Dados fictícios: os números e nomes de escola da tela foram trocados para preservar os dados da Secretaria.";

/**
 * Segunda linha da legenda, em mono: fonte, escala, datum, data e autoria.
 * Campo pendente aparece destacado no dev e some no build de produção.
 */
export function CreditosDaImagem({ creditos, className = "" }: { creditos: Creditos; className?: string }) {
  const { fonte, escala, datum, data, autoria } = creditos;
  const so = (texto: string | undefined, rotulo = "") => (texto && publicavel(texto) ? `${rotulo}${texto}` : "");
  const itens = [so(fonte, "Fonte: "), so(escala, "Escala "), so(datum), so(data), so(autoria, "Autoria: ")];
  if (!itens.some(Boolean)) return null;
  return <Separados as="span" className={`figura__creditos ${className}`} itens={itens} />;
}

/**
 * Figura de uma prancha, com número e legenda. Clicar abre a imagem no Visor,
 * com pinça, arrastar e dois toques, para ler os detalhes do mapa no celular.
 * Print com `ficticia` leva o aviso embaixo da legenda, aqui e na ampliação.
 * A imagem passa pelo `next/image`, que gera as versões menores para o celular
 * e escolhe pelo `sizes`; a ampliação abre o arquivo original, de 1600 px.
 * `preload` só nas primeiras figuras do relatório, as que aparecem logo.
 */
export function Figura({
  imagem,
  rotulo,
  preload = false,
  avisoCompleto = false,
  className = "",
  alturaMaxima,
  sizes = "(min-width: 1220px) 1180px, calc(100vw - 40px)",
}: {
  imagem: ImagemAtividade;
  /** Número da figura no relatório: "Fig. 08.1" (atividade 08, primeira imagem). */
  rotulo: string;
  preload?: boolean;
  /** Explica por que os dados são fictícios. Ligue só na primeira imagem da página. */
  avisoCompleto?: boolean;
  className?: string;
  /** Limita a altura da imagem na página (a ampliação mostra inteira). */
  alturaMaxima?: string;
  /** Largura que a imagem ocupa na página, para o navegador escolher a versão. */
  sizes?: string;
}) {
  const visor = useRef<ControleDoVisor>(null);

  return (
    <figure className={`figura ${className}`}>
      <button
        type="button"
        className="figura__botao"
        onClick={() =>
          visor.current?.abrir({ src: imagem.src, alt: imagem.alt, largura: imagem.largura, altura: imagem.altura })
        }
        aria-label={`Ampliar ${rotulo}: ${imagem.legenda}`}
      >
        <Image
          src={imagem.src}
          alt={imagem.alt}
          width={imagem.largura}
          height={imagem.altura}
          sizes={sizes}
          preload={preload}
          loading={preload ? "eager" : "lazy"}
          className="bg-folha object-contain"
          style={alturaMaxima ? { maxHeight: alturaMaxima } : undefined}
        />
      </button>
      <figcaption className="figura__legenda">
        <span className="figura__num">{rotulo}</span>
        <span className="min-w-0">
          <Texto>{imagem.legenda}</Texto>
          {imagem.ficticia && <span className="figura__aviso">{avisoCompleto ? AVISO_COMPLETO : AVISO_CURTO}</span>}
          <CreditosDaImagem creditos={imagem} />
        </span>
      </figcaption>

      <Visor
        ref={visor}
        rotulo={`${rotulo}: ${imagem.legenda}`}
        titulo={
          <p className="figura__legenda border-0 p-0">
            <span className="figura__num">{rotulo}</span>
            <span className="min-w-0">
              <Texto>{imagem.legenda}</Texto>
              {imagem.ficticia && <span className="figura__aviso">{AVISO_CURTO}</span>}
              <CreditosDaImagem creditos={imagem} />
            </span>
          </p>
        }
      />
    </figure>
  );
}
