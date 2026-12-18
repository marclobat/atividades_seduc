# Notas de design: o currículo como referência

Estudo do projeto do currículo (`curriculo_marcio_lobato`, publicado em https://marcio-lobato.vercel.app/), feito para o site de atividades na SEDUC-AM seguir a mesma família visual. O currículo é só referência: nada nele é alterado. Valores conferidos em `src/app/globals.css`, `src/app/layout.tsx`, `package.json` e nos componentes.

## 1. Stack e versões

| Item | No currículo | Observação para este site |
| --- | --- | --- |
| Next.js | ^16.5.2, App Router | Rotas todas estáticas: `generateStaticParams` + `dynamicParams = false` |
| React | ^19.3.1 | |
| TypeScript | ^7.0.2, estrito | `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters`; alias `@/*` → `src/*` |
| CSS | Tailwind CSS ^4.3.5 via `@tailwindcss/postcss` | Sem `tailwind.config`: tokens em `@theme` no `globals.css`; classes de componente em `@layer components` |
| Ícones | `lucide-react` ^1.93 | Uso mínimo: Sol/Lua do tema e os ícones da navegação do celular |
| Animação | nenhuma biblioteca | CSS (keyframes e transições) + `IntersectionObserver` |
| Fontes | `next/font/google` | Space Grotesk, Inter, IBM Plex Mono |
| Imagens | `<img>`/`<picture>` manuais, versão de 800 px para o celular | **Aqui: `next/image`**, como pedido |
| Lint e testes | nenhum; `scripts/verificar-conteudo.mjs` no `prebuild` barra o build | Aqui: ESLint (`eslint-config-next`) e o mesmo tipo de verificador de conteúdo |
| Deploy | Vercel, push na `main` vai para produção | Aqui: projeto Vercel separado |

Ponto a checar na implementação: o ESLint com regras de TypeScript (`typescript-eslint`) precisa do TypeScript 5.x. Se não funcionar com o 7, este site fica no 5.x e a diferença é registrada aqui.

## 2. Design tokens

### Cores (variáveis CSS, expostas ao Tailwind por `@theme inline`)

| Token | Claro | Escuro | Uso |
| --- | --- | --- | --- |
| `--papel` | #f2efe7 | #121714 | Fundo da página |
| `--papel-2` | #ede9df | #161c18 | Seção alternada (`.secao--alt`) |
| `--folha` | #fbf9f4 | #1a211d | Cartões, legenda, figuras |
| `--folha-hover` | #fffdf8 | #1f2823 | Cartão no hover |
| `--tinta` | #1a1917 | #ece7dc | Texto principal, bordas fortes |
| `--tinta-2` | #5f5a51 | #a8a194 | Texto secundário |
| `--linha` | #d9d3c6 | #2f3832 | Fios de 1 px |
| `--quadricula` | #ded8c9 | #1f2722 | Gratícula da abertura |
| `--relevo` | #c9c0ae | #34403a | Curvas de nível de fundo |
| `--verde` | #1e3a33 | #9ccbb8 | Botão cheio, filtro ativo |
| `--verde-hover` | #2b4f45 | #b6dacb | |
| `--sobre-verde` | #f2efe7 | #10201b | Texto sobre o verde |
| `--ocre` | #a8681e | #d9a441 | Traço, foco, seleção, destaque de gráfico |
| `--ocre-texto` | #8a5416 | #e0b05a | Texto pequeno em ocre (passa AA sobre o papel) |
| `--faixa` | #1e3a33 | #0f221c | Faixa escura (contato, navegação entre folhas) |
| `--faixa-tinta` / `--faixa-tinta-2` | #f2efe7 / #c9d3cd | #ece7dc / #b3c2ba | Texto na faixa |
| `--faixa-acento` | #d9a441 | #d9a441 | Botão ocre e rótulos na faixa |
| `--pendente` | #f3e7a8 | #5c5320 | Campo ainda não confirmado (`<mark class="pendente">`) |

Cores por área, ligadas por `data-area` (`--area-papel` para o fundo, `--area-curva` para as curvas e a amostra):
geoprocessamento #e3e7dc / #9fb08f; análise de dados #dfe4ea / #93a5b8; georreferenciamento #ede6d6 / #c0ac80; cartografia #e7e2ec / #ac9dbc (cada uma com a versão escura).

### Tipografia

- **Space Grotesk** 500/600 (`font-display`): títulos, números da legenda; `letter-spacing: -0.02em`.
- **Inter** 400/500 (`font-sans`): corpo.
- **IBM Plex Mono** 400/500 (`font-mono`): rótulos, datas, contagens, botões, filtros, legendas de figura.
- Escala única (`text-*`, cada degrau já com entrelinha): `rotulo` 11 · `meta` 12 · `legenda` 13 · `corpo-p` 15 · `corpo` 17 · `titulo-p` 20 · `titulo` 24 · `titulo-g` 28 · `numero` 32 · `secao` clamp(30–40) · `pagina` clamp(30–54). Nunca `text-[NNpx]` (a única exceção é o nome na abertura).
- Caixa alta só nos rótulos curtos de carta (`.rotulo`: mono, 11 px, `letter-spacing: 0.14em`; `.rotulo--acento` em ocre, 0.22em). Botões, filtros e links em caixa alta e baixa.
- Medida do parágrafo: `max-w-medida` = 62ch. `text-wrap: balance` nos títulos, `pretty` nos parágrafos.

### Espaçamento e larguras

- Margem lateral `--gut`: 20 px, 40 px a partir de 640 px (respeita a área segura).
- Respiros de seção: `py-secao` 56 → 72 px (≥768); `pt-abertura` 56 → 80 (≥640); `py-faixa` 48 → 56.
- Dentro das seções: `mt-bloco` 48, `mt-grupo` 24, `mt-item` 12.
- Larguras: `.wrap` 1180 px, `.wrap--largo` 1264, `.wrap--texto` 1000.

### Raios, sombras, bordas

- Raio de 2 px em botões, cartões, filtros e figuras. 999 px só na cápsula de navegação do celular; 20 px na gaveta de contato.
- Sem sombras, exceto a cápsula flutuante do celular (`0 8px 24px` com 8% de preto).
- Bordas sólidas de 1 px (`--linha`, ou `--tinta` para dar peso: legenda, figura, chip).
- Sem gradientes de cor. Únicas exceções: o véu de curvas sobre a capa do cartão e a gratícula (feita com `linear-gradient` de 1 px).

### Claro e escuro

`data-theme="light|dark"` no `<html>`, aplicado por um script no `<head>` antes da primeira pintura: vale a escolha salva no navegador, senão a preferência do sistema. `?tema=claro` ou `?tema=escuro` força um tema naquela visita. O botão `TemaAlternar` lê o atributo com `useSyncExternalStore` e salva a escolha. `themeColor` do viewport acompanha (#f2efe7 / #121714).

## 3. Estrutura de páginas e componentes

### Páginas do currículo

- **`/`**: cabeçalho fixo; abertura com gratícula, curvas de nível, rótulo "Currículo · Manaus · coordenadas", nome, chamada, botões e a faixa **Legenda** (escala gráfica + quatro números); seções numeradas 01 Sobre, 02 Áreas de atuação, 03 Experiência, 04 Projetos (descida de mapas + mosaico de cartões), 05 Aulas, pesquisa e campo, 06 Contato na faixa verde; rodapé.
- **`/catalogo`**: título de página, filtros em três níveis (coleção, área, ferramenta) guardados na URL, grade de cartões.
- **`/projetos/[slug]`** (a "folha"): abertura com o rótulo "Folha 07 · área · ano", título, resumo e origem; Fig. 01 em largura total; à esquerda "01 O trabalho / 02 Minha parte / 03 Entregas" e à direita a **Ficha técnica** (`.legenda`, fixa na rolagem a partir de 1024 px) com área, período, origem, atuação, ferramentas, mapinha e escala "Folha 7 de 30"; "Pranchas" em duas colunas; "Etapas e ferramentas" numa grade de fios; faixa verde com convite e "Próxima folha".

### Padrão de seção

`<section class="secao">` (fio no topo) com `.wrap` e `CabecaSecao` ("01 Título ———": número mono em ocre, título em Space Grotesk, fio até a margem). `.secao--alt` alterna o fundo. Faixa escura `.faixa` com curvas a 10–12% de opacidade.

### Conteúdo separado do layout

Todo texto vive em `src/data/*.ts`, com os tipos no mesmo arquivo; as páginas só montam. Texto entre colchetes `[assim]` é pendente: destacado em amarelo no desenvolvimento (`Texto`), escondido no build de produção (`publicavel`, `semPendentes`). O verificador de conteúdo cobra arquivos de imagem, medidas e versões reduzidas.

### Componentes

| Componente | O que faz |
| --- | --- |
| `Cabecalho` | Barra fixa com desfoque; marca, navegação (≥1024) ou "← Voltar"; botão de tema; recolhe no celular ao descer (`RecolheTopo`) |
| `Rodape` | Linha mono: "© ano Nome", fonte da malha, "Datum SIRGAS 2000" |
| `CabecaSecao` | Título numerado de seção e de subseção (`pequena`) |
| `LinkRotulo` | Ação em mono com seta ("Ver as 8 folhas →"), alvo de 44 px |
| `Separados` | Lista com "·" que nunca deixa o ponto sozinho no fim da linha |
| `Texto` | Destaca pendentes, cola número e unidade, não parte sigla com hífen (SEDUC-AM) |
| `Escala` | Escala gráfica de quatro segmentos com "N ↑" |
| `Relevo` (`RelevoDefs`, `RelevoInteiro`, `Trecho`) | Curvas de nível sintéticas e determinísticas (`lib/relevo.ts`), definidas uma vez por página; cada cartão mostra um trecho escolhido pelo hash do slug |
| `CartaoProjeto` | Capa 2:1 com chip da área e ano; véu de curvas sobre 60% da capa, que some no hover; título, resumo, "Abrir folha →" |
| `Figura` + `Visor` | Figura numerada ("Fig. 01") com legenda e créditos em mono; clique abre um `<dialog>` em tela cheia com pinça, arrasto, roda, dois toques e teclado |
| `Catalogo` | Filtro no cliente, estado na URL, nunca deixa a lista vazia |
| `NavegacaoCelular` | Abaixo de 1024 px: cápsula flutuante com ícones; o item da seção do momento vira uma pílula verde com o nome |
| `Revelar` | Revela na rolagem os blocos `data-revela` |
| `TemaAlternar` | Botão claro/escuro |

### Layout, grade e breakpoints

Mobile primeiro. Pontos de quebra do Tailwind: 640 (`sm`: duas colunas, margem de 40 px), 768 (`md`), 1024 (`lg`: navegação no topo, ficha lateral, mosaico em quatro colunas), 1280. Grades em CSS Grid; `.grade-fios` desenha fios de 1 px entre as células (gap de 1 px sobre fundo `--linha`). Abaixo de 640 px, o mosaico e as listas de registros viram `.trilho`, uma faixa que corre de lado com 85% da largura por item; tabelas largas viram blocos.

## 4. Animações e interações

- **Entrada da abertura**, uma vez: `html.m-enter` + `data-entra`, sobe 18 px e aparece em 700 ms, escalonado 90 ms por `--i`.
- **Revelação na rolagem**: `data-revela`, sobe 26 px em 700 ms, escalonado 80 ms; ligada por `html.revela-js` antes da pintura e desligada se o JavaScript não carregar em 4 s.
- **Hover** só com mouse (`hover: hover` e `pointer: fine`): cartão sobe 4 px e a borda escurece; capa aumenta 6%; véu de curvas some por transparência; seta anda 3 px; links desenham o sublinhado; botão sobe 1 px.
- **Toque**: sem realce cinza; resposta discreta em `:active`.
- **Movimento reduzido**: nada se move (os scripts nem ligam as classes; transições e animações zeradas).
- **Acessibilidade**: foco visível de 2 px em ocre (ocre claro nas faixas escuras); alvos de 44 px; "Pular para o conteúdo"; `aria-labelledby` nas seções; `<dialog>` para ampliação e gaveta.
- Curvas de transição: `--ease: cubic-bezier(0.2, 0.8, 0.2, 1)` e `--ease-enter: cubic-bezier(0.22, 1, 0.36, 1)`; durações de 150 a 500 ms.

## 5. Tom dos textos e idioma

- Português do Brasil em tudo: textos, nomes de variáveis, comentários.
- Técnico e direto, frases curtas. Primeira pessoa no que é dele ("fiz", "testei", "conferi"), nunca "testes automáticos".
- "Monografia", nunca "TCC". Nome no site: "Márcio Lobato".
- Sem números, resultados ou datas que não estejam nos documentos. Sem avisos e ressalvas com cara de texto automático.
- Sigilo da SEDUC: dados internos nunca aparecem; prints de painéis e sistemas só com valores e nomes fictícios (aviso "Dados fictícios" na figura); nos mapas, o quadro de créditos fica desfocado, menos o nome dele; sem nomes de chefias nem vínculos políticos.

## 6. O que este site reaproveita, adapta e deixa de fora

**Reaproveita quase igual:** os tokens e as classes de componente do `globals.css` (`.wrap`, `.secao`, `.cab-secao`, `.btn`, `.cartao`, `.legenda`, `.legenda-faixa`, `.grade-fios`, `.figura`, `.faixa`, `.filtro`, `.graticula`, movimento); o layout com as fontes e os scripts de tema e movimento; `Cabecalho`, `Rodape`, `CabecaSecao`, `LinkRotulo`, `Separados`, `Texto`, `Escala`, `Relevo` com `lib/relevo.ts`, `TemaAlternar`, `Revelar`, `RecolheTopo`, `lib/pendentes.ts`; o padrão do verificador de conteúdo.

**Adapta:**
- `CartaoProjeto` → cartão de atividade (frente de trabalho, período, tipo de atuação).
- `Figura` e `Visor` → com `next/image`.
- Folha de projeto → página da atividade.
- `Catalogo` → filtro por frente de trabalho.
- `--area-*` → cores das frentes (sistemas, geoprocessamento, BI, cartografia).
- Legenda da abertura → contagens calculadas a partir dos dados.
- `NavegacaoCelular` → com as seções deste site.

**Deixa de fora:** retrato e textos pessoais do currículo, PDF do currículo, convite de WhatsApp para clientes, seção de pesquisa acadêmica, contagem de anos de experiência e, provavelmente, os logos das ferramentas (detalhe técnico para este leitor).

**Candidatos para a proposta:** a descida de mapas (`DescidaDeMapas`) e o mapa do Amazonas (`MapaAmazonas`), que mostram a escala do trabalho, do estado à escola.

**Obrigatório e novo aqui:** `noindex` (`robots: { index: false, follow: false }` nos metadados e `robots.ts` com `disallow: /`); `next/image` com `alt` descritivo; ESLint sem erros; projeto Vercel separado.
