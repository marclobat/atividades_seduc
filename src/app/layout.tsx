import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atividades | Márcio Lobato",
  description:
    "Portfólio de atividades de geoprocessamento, cartografia, Business Intelligence e sistemas na SEDUC-AM.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
