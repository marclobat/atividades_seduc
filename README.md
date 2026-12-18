# Atividades que fiz na SEDUC-AM

Relatório das atividades que Márcio Lobato, analista de dados, fez na SEDUC-AM (GETAG/DETIN) desde que entrou, em 2023, numa página só, para mandar à direção: a capa com o link para o currículo e o índice das atividades (desenhado como o quadro de articulação de uma série de cartas), as 24 atividades em sequência, agrupadas em quatro frentes (base geográfica das escolas, mapas e plantas, painéis de gestão e sistemas), e o quadro geral em tabela. Cada atividade tem a âncora `#<slug>`. Usa a identidade do currículo (`curriculo_marcio_lobato`) num layout próprio de relatório; ver [DESIGN-NOTES.md](DESIGN-NOTES.md) e [documentacao/PLANO-DE-IMPLEMENTACAO.md](documentacao/PLANO-DE-IMPLEMENTACAO.md).

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento (campos pendentes aparecem destacados) |
| `npm run build` | Confere o conteúdo (`verificar`) e gera o site |
| `npm run start` | Serve o build |
| `npm run lint` / `npm run typecheck` | ESLint e TypeScript |
| `npm run verificar` | Campos, imagens, relacionadas, pontuação e nada sem tratamento em `public/` |
| `npm run capturas` | Fotografa a página a 390, 768 e 1440 px, nos dois temas, e gera `capturas/relatorio.pdf` (com o site no ar) |

## Conteúdo

- Atividades: `src/data/atividades.ts`. A ordem do arquivo é a ordem do site. Para acrescentar uma, inclua um objeto e ponha as imagens tratadas em `public/atividades/<slug>/` (com a `miniatura.webp` da folha do índice).
- Título, apresentação e endereço do currículo: `src/data/perfil.ts`.
- PDF: o botão "Imprimir ou salvar em PDF" da capa abre a impressão do navegador; as regras de `@media print` em `src/app/globals.css` cuidam das quebras de página.
- Relatório formal assinado: `public/documentos/relatorio-de-atividades-marcio-lobato.pdf`, aberto pelo terceiro botão da capa. Para trocar, substitua o arquivo sem regravá-lo (regravar quebra a assinatura) e acerte `perfil.relatorioFormal.tamanho`; o `verificar` avisa se o tamanho não bater.
- Texto entre colchetes, `[assim]`, é pendente: aparece destacado em desenvolvimento e some no build de produção.
- Tudo em `public/` fica acessível por endereço. Originais, imagens sem tratamento e textos de trabalho ficam em `material/`.
