# Plano de implementação do site de atividades na SEDUC-AM (etapa 4)

Este plano transforma o projeto `atividades_seduc` num site **só com as atividades da SEDUC-AM**, para enviar ao diretor responsável pelo contrato. Leia antes: [PEDIDO-ORIGINAL.md](PEDIDO-ORIGINAL.md), [../DESIGN-NOTES.md](../DESIGN-NOTES.md), [INVENTARIO.md](INVENTARIO.md) e [PROPOSTA.md](PROPOSTA.md).

## Regra principal: o design é o do currículo

**O site do currículo é a referência visual e de código.** Repositório: `D:\repositorio\projetos\curriculo_marcio_lobato` (somente leitura: nada é alterado lá). Publicado em https://marcio-lobato.vercel.app/.

O site de atividades deve parecer da mesma família: quem abrir os dois lado a lado precisa reconhecer o mesmo autor. Ele é **adaptado à demanda**, não uma cópia.

**Igual ao currículo:**
- Os mesmos tokens do `globals.css`: cores (papel `#f2efe7`, tinta, verde-petróleo, ocre), tema escuro, escala tipográfica (`text-rotulo` … `text-pagina`), respiros (`py-secao`, `mt-bloco`…), raios de 2 px, fios de 1 px, sem sombras e sem gradientes.
- As mesmas fontes: Space Grotesk, Inter e IBM Plex Mono, por `next/font`.
- A mesma identidade de carta topográfica: gratícula, curvas de nível (`Relevo`), caixa Legenda com escala gráfica, seções numeradas 01, 02…, faixa verde, rodapé com o datum.
- Os mesmos componentes, copiados e adaptados: `Cabecalho`, `Rodape`, `CabecaSecao`, `LinkRotulo`, `Separados`, `Texto`, `Escala`, `Relevo` + `lib/relevo.ts`, `TemaAlternar`, `Revelar`, `RecolheTopo`, `CartaoProjeto`, `Figura` + `Visor`, `Catalogo`, `NavegacaoCelular`, `lib/pendentes.ts`.
- O mesmo movimento: entrada da abertura, revelação na rolagem, hover só com mouse, nada se move com movimento reduzido.
- Os mesmos padrões de código: conteúdo só nos dados, páginas só montam; nomes, comentários e textos em português; TypeScript estrito; alias `@/*`.

**Adaptado à demanda:**
- O leitor é um diretor: primeiro a entrega e o valor, depois a técnica.
- Sem retrato, sem textos pessoais do currículo, sem PDF do currículo, sem convite de WhatsApp para clientes.
- Frentes de trabalho no lugar das áreas do catálogo, com selos de situação e de atuação.
- Seção "Em andamento", que embasa a continuidade.
- `next/image` no lugar de `<img>`, `noindex`, `@media print` e ESLint.

Sempre que houver dúvida de desenho, abra o arquivo equivalente no currículo e siga o que está lá.

## Passo 0: decisões antes de codar

Responder às 10 lacunas da seção 5 do [INVENTARIO.md](INVENTARIO.md) e aprovar a [PROPOSTA.md](PROPOSTA.md). Até lá, campo sem resposta entra como pendente `[assim]`: aparece destacado no desenvolvimento e some no build de produção.

Decisões recomendadas, que também precisam de confirmação:
- Quatro frentes: Base geográfica das escolas, Mapas e plantas, Painéis de gestão, Sistemas.
- Página própria por atividade (`/atividades/<slug>`), e não modal.
- Seção "Do estado à escola" (descida de mapas): opcional, fica para o fim.

## Passo 1: limpar o projeto (só SEDUC)

1. Criar a branch de trabalho a partir de `relatorio-de-atividades`.
2. Tirar de `public/` tudo o que não vai ao site, porque tudo em `public/` fica acessível por endereço:
   - os trabalhos externos (`02-…` a `05-…`, `09-…`, `centenario-atualizado/`);
   - as imagens sem tratamento das atividades da SEDUC (nomes da equipe nos créditos, números reais nos painéis);
   - os originais pesados (PNG e JPG), os `relatorio.md`, os `imagens.md` e o `README.md`.

   Destino: `material/` na raiz (versionado, não servido), como no currículo. Os trabalhos externos podem ir para `material/externos/` ou sair do repositório, conforme a sua decisão.
3. Remover o scaffold antigo: `src/content/` (21 arquivos `.ts`, `types.ts`, `validate.ts`, `activities.generated.ts`), `scripts/generate-activity-registry.mjs`, `scripts/next.mjs` e o `README.md` padrão do create-next-app.
4. Manter `prototipo/` e `documentacao/` como estão.

## Passo 2: alinhar a stack com o currículo

- `package.json`: Next, React, Tailwind 4 com `@tailwindcss/postcss` (no lugar de `@tailwindcss/turbopack`), `lucide-react`, nas versões do currículo.
- TypeScript: o currículo usa o 7. Verificar se `eslint-config-next` (typescript-eslint) funciona com ele; se não, ficar no 5.x e registrar a diferença no `DESIGN-NOTES.md`.
- `tsconfig.json` igual ao do currículo (estrito, `noUncheckedIndexedAccess`, `@/*` → `src/*`), `postcss.config.mjs` igual.
- Scripts: `dev`, `build` (com `prebuild` rodando o verificador), `start`, `lint`, `typecheck`, `verificar`.
- Ler o guia do Next em `node_modules/next/dist/docs/` antes de usar uma API nova (aviso do `AGENTS.md`).

## Passo 3: base visual

1. Copiar o `globals.css` do currículo e remover só o que não será usado (descida, se ficar de fora; pesquisa; mapa do Amazonas, se ficar de fora). Trocar as quatro cores de área (`data-area`) pelas quatro frentes, com os mesmos tons.
2. `layout.tsx`: as mesmas fontes, o mesmo script de tema e o mesmo de movimento, `RelevoDefs`, `Revelar`, `lang="pt-BR"`. Metadados com `robots: { index: false, follow: false }`; acrescentar `src/app/robots.ts` com `disallow: "/"`.
3. Copiar os componentes listados na regra principal, mantendo nomes e comentários em português.

## Passo 4: dados (`src/data/atividades.ts`)

- Tipos e dados no mesmo arquivo, como `projetos.ts` no currículo. Campos na [PROPOSTA.md](PROPOSTA.md): `slug`, `titulo`, `frente`, `resumo`, `periodo`, `situacao`, `atuacao`, `itemRelatorio?`, `setor?`, `descricao`, `papel`, `entregas`, `ferramentas`, `imagens?`, `relacionadas?`, `destaque?`.
- `src/data/perfil.ts`: nome, cargo, frase da abertura e contato (só o que você aprovar).
- Textos a partir do [INVENTARIO.md](INVENTARIO.md) e do `RELATORIO_DE_ATIVIDADES.md`, na voz do currículo: primeira pessoa no que é seu, direto, sem número que não esteja nos documentos, **sem números internos dos painéis**, sem nomes de chefias e colegas, sem links de homologação.
- Adicionar uma atividade = acrescentar um objeto ao arquivo e as imagens à pasta.

## Passo 5: imagens

- Fonte das versões tratadas: `curriculo_marcio_lobato/public/projetos/<pasta>/` (créditos desfocados nos mapas, dados fictícios nos painéis). A tabela da seção 3 do inventário diz qual usar em cada atividade.
- Copiar para `public/atividades/<slug>/` já limpo: a imagem, a versão `-800.webp` e uma `miniatura.webp` para o cartão.
- Tratar `mapa-cdes-manaus.webp` (desfocar o quadro "Conteúdo do mapa" no canto inferior direito, menos o seu nome) ou deixá-lo de fora.
- Prints com dados fictícios levam `ficticia: true` e o aviso "Dados fictícios" na legenda, como no currículo.
- Componente de imagem com `next/image`: `width`/`height` reais, `sizes` igual ao da `Figura` do currículo, `alt` descritivo, `priority` só na Fig. 01.
- Atividade sem imagem: mapa do Amazonas (`MapaAmazonas` do currículo) ou curvas de nível no cartão.

## Passo 6: páginas

Estrutura detalhada na [PROPOSTA.md](PROPOSTA.md).
- `/` (base: `src/app/page.tsx` do currículo): abertura com Legenda, 01 Em resumo, 02 Destaques, 03 Todas as atividades (filtro por frente, atuação e situação, guardado no link, e o quadro geral em tabela), 04 Em andamento, 05 Contato.
- `/atividades/[slug]` (base: `src/app/projetos/[slug]/page.tsx` do currículo): abertura com selos, Fig. 01, O que é / O que eu fiz / Entregas com a ficha ao lado, pranchas, faixa com anterior e próxima. `generateStaticParams` + `dynamicParams = false`.
- `not-found.tsx` no estilo do currículo.
- Celular primeiro; a `NavegacaoCelular` com as seções deste site.
- `@media print`: sem cabeçalho fixo nem navegação, cartões sem animação, quebras de página entre atividades.

## Passo 7: verificação

- Verificador de conteúdo (`scripts/verificar-conteudo.mjs`, no padrão do currículo) no `prebuild`: campos obrigatórios, imagem existente com medida certa, versão de 800 px, slug único, relacionadas válidas, nenhum arquivo sem tratamento em `public/`.
- `npm run lint`, `npm run typecheck` e `npm run build` sem erros e sem avisos relevantes.
- Comparar lado a lado com o currículo, a 390, 768 e 1440 px, nos temas claro e escuro (o script `capturas.mjs` do currículo pode ser adaptado).
- Teclado: foco visível em tudo, Visor fecha com Esc, filtro funciona sem mouse. Contraste AA.
- Conferir uma a uma as imagens publicadas: nenhum nome de colega ou chefia, nenhum número interno real.

## Passo 8: publicação

- Projeto **separado** na Vercel, ligado a este repositório (`marclobat/atividades_seduc`). Não usar o projeto do currículo.
- Conferir no ar: `noindex` no HTML, `robots.txt` bloqueando tudo, imagens carregando.
- Resumo final com o que foi feito e as pendências (lacunas de conteúdo, imagens a tratar).
