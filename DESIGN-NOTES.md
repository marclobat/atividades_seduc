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

## 7. Diferenças registradas na implementação (18/12/2026)

- **TypeScript 5.9, e não 7.** O `typescript-eslint`, usado pelo `eslint-config-next`, aceita só TypeScript abaixo de 6.1. O `tsconfig.json` é o mesmo do currículo.
- **Imagens com `next/image`.** O otimizador do Next gera as versões menores, então não há arquivos `-800.webp`; a folha do índice usa a `miniatura.webp`. O Visor continua com `<img>`, porque troca a imagem ao abrir e aproxima com `transform`.
- **Ferramentas só com o nome**, sem logo (`ChipFerramenta` simplificado; o CSS dos logos saiu).
- **Descida de mapas fora**, por enquanto (era opcional na proposta). O CSS dela saiu; a escala viva do Visor virou `.visor__escala`.
- **Quatro frentes no lugar das quatro áreas**, com os mesmos tons: base geográfica (verde), mapas e plantas (lilás), painéis (azul), sistemas (areia).
- **Quadro geral em tabela** (`.tabela--blocos`, que vira blocos no celular) e `@media print`.

## 8. De cópia do currículo para relatório (18/12/2026)

A primeira versão repetia a página inicial do currículo (abertura com o nome, destaques, em andamento, contato e uma página por atividade). O site passou a ser um relatório para a direção, numa página só, com a mesma identidade e um layout próprio:

- **Uma rota.** Saíram as páginas `/atividades/<slug>`; cada atividade é um bloco com a âncora `#<slug>`.
- **Capa:** título, autoria, dois parágrafos de apresentação, "Ver o currículo" e "Imprimir ou salvar em PDF".
- **Quadro de articulação** (`QuadroDeArticulacao`): o índice desenhado como o de uma série de cartas. As 24 atividades são folhas numeradas, encostadas umas nas outras, numa faixa por frente; cada folha mostra a miniatura ou, sem imagem, um trecho das curvas de nível. É o elemento marcante da página.
- **Atividade** (`FolhaAtividade`): a ficha (período, atuação, situação, item do relatório, setor, ferramentas e atividades ligadas) numa coluna fixa à esquerda a partir de 1024 px e, ao lado, título, resumo, figura, "O que é", "O que eu fiz", "Entregas", "O que segue em 2027" e as pranchas. As figuras levam o número da atividade (Fig. 10.3).
- **Atividade sem imagem não tem figura.** O mapa do Amazonas repetido em 13 atividades não dizia nada ao leitor; saiu, com os dados dele.
- **Pouco movimento:** só a entrada da capa. Saíram a revelação na rolagem e o topo que recolhe.
- **Impressão:** cada frente e o quadro geral começam em página nova; figura, ficha e linha da tabela não quebram; a ficha vira duas colunas.
- **Saíram:** cartões, mosaico de destaques, filtros, navegação do celular, gaveta, convite, faixa verde, selos, `LinkRotulo`, `Escala`, `CabecaSecao`, `Revelar`, `MapaAmazonas` e o campo `destaque` dos dados.

## 9. O que é meu e o que foi participação (18/12/2026)

O relatório tratava as 24 atividades do mesmo jeito: a atuação só aparecia na ficha. Para o diretor ver de cara o que é do Márcio, sem mudar dados, ordem nem layout, tudo calculado a partir de `atuacao`, `situacao` e `periodo` (`ehPropria`, `estaEmCurso`, `anosDoPeriodo`, `anosDoRelatorio` em `src/data/atividades.ts`):

- **Quadro de articulação:** o número da folha vem cheio, em verde, quando a atuação é autoria ou execução, e só com o contorno nas outras; um ponto ocre no canto marca o que segue em 2027. Legenda no cabeçalho do quadro; o leitor de tela ouve a atuação no link da folha. Abaixo de 480 px, duas folhas por linha (com três, os títulos quebravam no meio da palavra).
- **Capa:** uma linha de números sob o subtítulo (`.capa__margem`): atividades, quantas são de autoria ou execução, quantas seguem em 2027, frentes.
- **Atividade:** o rótulo virou "Atividade 14 · Autoria · Em uso", com a atuação própria em verde; "O que eu fiz" ganhou o fio verde à esquerda (o ocre continua sendo de "O que segue em 2027").
- **Quadro geral:** o período ganhou uma linha do tempo, uma casa por ano (`.anos`), com o eixo no cabeçalho da coluna.
- **Impressão:** as marcas saem em cor (`print-color-adjust: exact`) e o quadro geral cabe no A4 (antes, Situação e Item ficavam de fora da página).

## 10. Título, cargo e passe de clareza (18/12/2026)

Pedido do Márcio: deixar claro que são as atividades que ele fez, no tempo em que está na SEDUC, com o cargo de analista de dados na GETAG/DETIN. Ele também achou muita coisa difícil de entender. O passe seguiu o método da skill `impeccable`, instalada no projeto do currículo: modo Read, layout, clarify e piso de acabamento. A identidade não mudou.

- **Textos:** o título passou a "Atividades que fiz na SEDUC-AM", sem anos. O subtítulo ficou "Relatório de Márcio Lobato, analista de dados na GETAG/DETIN. Tudo o que fiz desde que entrei na Secretaria, em 2023." (campo `perfil.chamada`). A apresentação diz "na GETAG/DETIN" no lugar de "na equipe de geoprocessamento". O título da aba é `título | nome`.
- **Palavras do leitor:** "Quadro de articulação" virou "Índice das atividades"; o desenho continua o de uma série de cartas, mas o nome não é jargão. "Ligada a" virou "Atividades relacionadas", e "Relatório GETAG 2025 / Item" virou "No Relatório Anual GETAG 2025 / item". No quadro geral, a coluna passou a "Item no relatório".
- **Glossário das atuações** (`SIGNIFICADO_DA_ATUACAO`), embaixo da legenda do índice, com os textos aprovados pelo Márcio.
- **Cada coisa dita uma vez:** saiu o rótulo acima do título ("eyebrow"). O número abre o título, na mesma caixinha do índice: cheia em verde quando o trabalho é dele, só com o contorno nas outras. Embaixo do título vem uma linha "Atuação · Situação · Período". A ficha não repete esses três campos.
- **Sem fios de um lado só:**
  - "O que eu fiz" virou um quadro fechado (fundo `--folha`, borda `--linha`), o único do texto.
  - "O que segue em 2027" leva o ponto ocre do índice.
  - O cabeçalho da frente fecha com um fio inteiro na cor dela, e a primeira atividade não repete o fio.
- **Pranchas:** a moldura é sempre 4:3, com a imagem inteira dentro (print de celular, login ou painel), e as figuras de uma linha têm a mesma altura. Com quatro pranchas, a grade fica em 2 × 2.
- Assim, a seção 9 fica atualizada em dois pontos: o fio verde de "O que eu fiz" e o rótulo "Atividade 14 · Autoria · Em uso" saíram.

## 11. Botão de tema visível (18/12/2026)

Pedido do Márcio: a troca de tema já existia, mas o botão era só um ícone pequeno, sem borda, fácil de passar despercebido.

- **Borda e nome do tema:** o botão (`.btn--tema`) leva borda em `--tinta-2` e o nome do tema para onde vai, "Escuro" com a lua ou "Claro" com o sol. Mede 36 px de altura com mouse e 44 × 44 px no toque. Abaixo de 640 px fica só o ícone, com a borda. O leitor de tela ouve "Usar o tema escuro" ou "Usar o tema claro".
- **Sem piscar:** o ícone e o texto saem do CSS (variante `dark:`), pelo `data-theme` que o script do layout aplica antes da primeira pintura. O botão já chega certo no HTML e não troca de texto quando o React carrega. Com isso, o `TemaAlternar` não lê mais o tema com `useSyncExternalStore`: o clique lê o atributo na hora.
- **Topo no celular de 360 px:** a barra transbordava e o botão encostava na borda da tela. Abaixo de 640 px, os espaços entre o nome, os links e o botão passaram a 12 px, e a margem lateral de 20 px voltou.

## 12. Relatório formal assinado para baixar (18/12/2026)

Pedido do Márcio: oferecer no site o relatório formal (25 páginas, no modelo de ata da SEDUC, assinado no gov.br), além do "Imprimir ou salvar em PDF", que imprime a própria página.

- **Terceiro botão na capa:** "Relatório formal assinado · PDF, 3,7 MB", com borda, igual ao de imprimir. Abre o PDF numa aba nova, onde o navegador mostra, imprime e baixa. No computador, fica na linha de baixo dos outros dois. No celular, o tamanho desce para uma segunda linha dentro do botão. Na impressão do site o botão some, como os outros.
- **PDF intocado:** o arquivo fica em `public/documentos/relatorio-de-atividades-marcio-lobato.pdf`, idêntico ao assinado (mesmo SHA-256). Regravar ou comprimir o PDF quebra a assinatura do gov.br.
- **Endereço e tamanho em `perfil.relatorioFormal`** (`src/data/perfil.ts`).
- **Verificador:** é a única exceção à regra "só WebP de atividade em `public/`". O verificador confere que o arquivo é PDF e que o tamanho anunciado no botão bate com o do arquivo, para o rótulo não ficar desatualizado quando o PDF for trocado.
