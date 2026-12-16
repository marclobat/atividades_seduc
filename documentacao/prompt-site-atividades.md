# Prompt inicial — Site de atividades (Next.js + Vercel)

> Cole o conteúdo abaixo (da linha `---` em diante) no Claude Code dentro do VS Code, na pasta vazia onde o projeto vai nascer.

---

## Contexto

Sou Márcio Victor Neves Lobato, da GETAG/DETIN na SEDUC-AM (Secretaria de Estado de Educação e Desporto Escolar do Amazonas). Atuo na equipe de geoprocessamento e também em painéis de BI e em sistemas da gerência.

Preciso de um site para apresentar as minhas atividades à chefia: cada atividade com título, categoria, período, qual foi a minha atuação, uma descrição breve e imagens (prints de painéis, mapas, plantas cartográficas, telas de sistemas).

O site é um portfólio de trabalho, não um blog e não um currículo. Quem vai ler é gestor público: precisa bater o olho e entender o que foi feito, em que ano e qual foi o meu papel.

## O que construir

Um site estático em Next.js, publicado na Vercel, em português do Brasil.

**Stack obrigatória:**
- Next.js (App Router) com TypeScript
- Tailwind CSS
- `next/image` para todas as imagens
- Sem banco de dados, sem CMS, sem autenticação: o conteúdo mora em arquivos no repositório
- Build estático (`output: 'export'` só se não atrapalhar o `next/image`; se atrapalhar, build normal da Vercel)

**Não usar:** bibliotecas de UI pesadas (MUI, Chakra, Ant), animações elaboradas, dependências que eu teria que aprender para editar conteúdo.

## Modelo de dados

Cada atividade é um arquivo próprio, para eu adicionar uma nova copiando a anterior. Decida entre MDX ou TypeScript por arquivo e explique a escolha em uma linha — o que importa é que adicionar atividade seja: criar um arquivo, colocar as imagens numa pasta, pronto. Nada de registrar a atividade em dois lugares.

Campos:

| Campo | Tipo | Observação |
| --- | --- | --- |
| `slug` | string | derivado do nome do arquivo |
| `titulo` | string | |
| `categoria` | enum | `sistemas` \| `geoprocessamento` \| `bi` \| `cartografia` |
| `periodo` | string | `"2025"`, `"2023–2025"`, `"2026"`, `"em andamento"` |
| `atuacao` | enum | `autoria` \| `execucao` \| `participacao` \| `manutencao` \| `apoio` — vira um selo visível no card |
| `papel` | string | uma frase: o que exatamente eu fiz |
| `descricao` | string/MDX | 2 a 5 frases |
| `itemRelatorio` | string? | nº do item no Relatório Anual GETAG 2025, quando houver (ex.: `"2.23"`) |
| `setorSolicitante` | string? | ex.: `"DEGESC/NIG"`, `"NGC"` |
| `imagens` | array | `{ src, alt, legenda? }` |
| `destaque` | boolean | aparece na home |

Tipe tudo com TypeScript e valide no build (Zod ou um type guard próprio): se eu esquecer um campo obrigatório ou escrever uma categoria que não existe, o build tem que quebrar com mensagem clara, não publicar errado.

## Páginas

1. **Home (`/`)** — nome, cargo/área, uma linha de apresentação, contagem por categoria, e as atividades em `destaque`.
2. **Atividades (`/atividades`)** — grade de cards com filtro por categoria, por período e por tipo de atuação. Filtro na URL (query string), para eu mandar um link já filtrado para a chefia. Funciona sem JavaScript no caso mais simples.
3. **Atividade (`/atividades/[slug]`)** — título, selos (categoria, período, atuação, item do relatório), descrição, e a galeria de imagens com legenda. Navegação para a anterior/próxima.
4. **Sobre (`/sobre`)** — texto curto sobre a atuação na GETAG e as frentes de trabalho.

Breadcrumb simples, nada de menu hambúrguer complicado.

## Imagens

- Ficam em `public/atividades/<slug>/`, referenciadas por caminho relativo.
- `next/image` com `width`/`height` declarados, `sizes` correto e `placeholder="blur"` onde der.
- `alt` obrigatório e validado no build: imagem sem `alt` quebra o build.
- Na página da atividade, clicar na imagem abre em tamanho maior (lightbox simples, feito à mão, sem biblioteca).
- Documente o tamanho e o formato recomendados para eu exportar os prints (largura máxima, WebP ou PNG).

## Visual

- Sóbrio, institucional, legível. Fonte do sistema ou uma do `next/font`. Nada de gradiente, glassmorphism ou dark mode automático.
- Totalmente responsivo: vou abrir isso no celular numa reunião.
- Acessível: contraste AA, navegação por teclado, foco visível, HTML semântico.
- Bom para imprimir em PDF (`@media print`): a chefia pode querer imprimir.

## Conteúdo inicial

Crie as atividades abaixo já com `titulo`, `categoria`, `periodo`, `atuacao`, `papel` e `itemRelatorio` preenchidos, e a `descricao` como um rascunho curto que eu depois reescrevo. Em cada pasta de imagens, deixe um `.gitkeep` e um comentário dizendo que as imagens entram ali.

**Sistemas**
- Mapa Digital de Escolas SEDUC — 2025 — participação — item 1.10 — atuou na frente de dados geoespaciais das escolas que alimentam o mapa público.
- SISPAGE — Painéis de Gestão — em andamento — manutenção — item 1.12 — gerenciador e alimentador: cadastro dos painéis de BI, organização por área e gestão dos acessos dos usuários.
- Portal GEO — 2025 — participação — item 1.14 — não desenvolveu o sistema; atuou nos testes e produziu o conteúdo que o portal disponibiliza (plantas, coordenadas e dados estruturais das escolas).

**Geoprocessamento**
- Mapeamento das CDE's e CRE's — 2025 — participação — item 2.10 — mapeamento das Coordenadorias Distritais e Regionais de Educação, com coleta via KoBo Toolbox e consolidação das coordenadas em mapa digital.
- Escolas em Risco Ambiental — 2025 — participação — item 2.11 — identificação das escolas em áreas suscetíveis a inundação, erosão e deslizamento, cruzando dados da CPRM e da Defesa Civil do Amazonas com a base de escolas.
- Atualização de Dados no GeoServer — 2025 — participação — item 2.12 — inclusão de novas coordenadas, gestão de localizações inativas e incorporação de dados estatísticos, territoriais e de infraestrutura das escolas.
- Produção Cartográfica — 2025 — execução — item 2.13 — mapas técnicos e temáticos, plantas topográficas e plantas de situação/localização das unidades escolares, a partir do banco geográfico institucional.
- Estudos Espaciais — 2025 — participação — item 2.14 — análise de cobertura vegetal e áreas verdes de três unidades escolares, com validação e integração dos registros ao GeoServer.

**Business Intelligence**
- BI Dados Educacionais — 2025 — apoio — item 2.17 — processamento dos dados que alimentam o painel.
- BI Acompanhamento de Avaliação Contínua — em andamento — manutenção — item 2.20 — atualização do painel; setor solicitante DEGESC/NIG.
- BI Plano de Gestão Escolar + R3G — 2025 — autoria — item 2.23 — painel para o Núcleo de Inteligência e Gestão: status das ações da SEDUC, estágios de execução e cronogramas de entrega por tipo de plano.
- BI Monitoramento Pacto de Recomposição — 2025 — autoria — item 2.24 — monitoramento das ações do Pacto Nacional pela Recomposição das Aprendizagens no Ensino Fundamental, com dados coletados via formulário digital sob governança do NGC.
- BI Monitoramento do Programa das Adolescências — 2025 — autoria — item 2.25 — situação dos Clubes de Aprendizagem das Escolas das Adolescências, por indicador e por unidade escolar, com visão consolidada da rede estadual.

**Cartografia (não consta no Relatório GETAG 2025)**
- Georreferenciamento e plantas cartográficas de todas as escolas da SEDUC — 2023–2025 — execução — destaque — feito escola por escola; as plantas alimentaram o Portal GEO. Projeto mais extenso do período.
- Mapeamento e georreferenciamento das escolas da capital e do interior — 2023–2025 — execução.
- Criação e gerenciamento do GeoServer da SEDUC — 2023–2025 — participação — carregamento de dados internos e externos para análise de dados, produção de mapas e demais produtos.
- Plantas de localização das escolas — 2023–2025 — execução.
- Mapa de coordenadorias SEDUC — 2023–2025 — participação.
- Mapa de coordenadorias de Manaus e coordenadorias regionais — 2023–2025 — execução.
- Mapa indígena e educação SEDUC — 2023–2025 — execução.
- Mapa administrativo SEDUC — 2026 — execução.

Marque como `destaque` as de autoria e o georreferenciamento de todas as escolas.

## Ordem de trabalho

Faça nesta ordem e me mostre o resultado de cada etapa antes de seguir:

1. Projeto criado, rodando em `npm run dev`, com o modelo de dados, a validação e **duas** atividades de exemplo (uma de BI, uma de cartografia).
2. As três páginas de listagem e detalhe funcionando com essas duas.
3. As 21 atividades restantes.
4. Visual, responsividade, acessibilidade e impressão.
5. `README.md` com: como rodar, **como adicionar uma atividade nova passo a passo**, como exportar as imagens e como publicar na Vercel.

## Deploy

- `.gitignore` adequado, sem `node_modules` nem `.next` no repositório.
- Um commit por etapa, mensagens em português.
- Pronto para `vercel` / import direto do GitHub, sem variável de ambiente nenhuma.
- Nada de telemetria, analytics ou fonte externa: é conteúdo institucional.

## Como trabalhar comigo

Antes de começar, me diga em três linhas: a escolha entre MDX e TypeScript para o conteúdo e por quê, e qualquer decisão que você fez por mim. Se algo estiver ambíguo, escolha o caminho mais simples de manter e me avise — não pergunte a cada passo.
