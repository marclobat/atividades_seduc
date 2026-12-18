import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";

import { RelevoDefs } from "@/components/Relevo";
import { perfil } from "@/data/perfil";

import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter", display: "swap" });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const TITULO = `${perfil.titulo} | ${perfil.nome}`;
const DESCRICAO = `Relatório de atividades de ${perfil.nome} na ${perfil.orgao} (${perfil.setor}): base geográfica das escolas, mapas e plantas, painéis de gestão e sistemas.`;

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  // Site para quem recebe o link: fora dos buscadores (ver também robots.ts).
  robots: { index: false, follow: false },
  openGraph: { title: TITULO, description: DESCRICAO, type: "website", locale: "pt_BR", siteName: perfil.nome },
};

export const viewport: Viewport = {
  // A página vai até a borda da tela; as margens respeitam a área segura.
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2efe7" },
    { media: "(prefers-color-scheme: dark)", color: "#121714" },
  ],
};

/**
 * Aplica o tema antes da primeira pintura: a escolha salva no navegador ou, sem
 * escolha, a preferência do sistema. `?tema=claro` ou `?tema=escuro` no endereço força
 * um tema só naquela visita (útil para capturas de tela). Ver o guia "Preventing Flash" do Next.
 */
const SCRIPT_TEMA = `(function(){try{var q=new URLSearchParams(location.search).get("tema");var t=q||localStorage.getItem("tema");if(t!=="claro"&&t!=="escuro")t=matchMedia("(prefers-color-scheme: dark)").matches?"escuro":"claro";document.documentElement.setAttribute("data-theme",t==="escuro"?"dark":"light")}catch(e){}})()`;

/**
 * Liga a entrada da capa antes da primeira pintura (`m-enter`): é o único
 * movimento da página. Com movimento reduzido, nada entra.
 */
const SCRIPT_MOVIMENTO = `(function(){if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("m-enter")})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      data-theme="light"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_MOVIMENTO }} />
      </head>
      <body>
        <RelevoDefs />
        {children}
      </body>
    </html>
  );
}
