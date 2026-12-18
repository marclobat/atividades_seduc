# Proposta de estrutura do site (etapa 3, aguardando aprovação)

Leitor: o diretor responsável pelo contrato. Quer ver, em poucos minutos, o que foi entregue, o que está em uso e o que continua. A técnica fica embaixo, para quem quiser abrir.

## Agrupamento: quatro frentes

| Frente | Atividades (nº do inventário) | Em uma frase |
| --- | --- | --- |
| **Base geográfica das escolas** | 14, 15, 16, 6, 4, 5, 8 | A localização e os dados físicos de cada escola, guardados no GeoServer, que alimentam mapas, plantas e sistemas |
| **Mapas e plantas** | 7, 17, 18, 19, 20, 21 | A cartografia oficial da Secretaria, do mapa do estado à planta de cada escola |
| **Painéis de gestão** | 11, 12, 13, 9, 10, 22, 23 | Painéis que as áreas usam para acompanhar programas e planos, e as versões web em andamento |
| **Sistemas** | 24, 2, 1, 3 | Sistemas que desenvolvo, mantenho ou abasteço com dados |

Cada atividade leva também a **situação** (Entregue, Em uso, Em andamento, Em desenvolvimento, Em homologação) e o **tipo de atuação** (Autoria, Execução, Participação, Manutenção, Apoio), sempre visíveis.

## Página inicial (`/`), seções numeradas como no currículo

0. **Abertura**, com gratícula e curvas de nível. Rótulo "Atividades · SEDUC-AM · GETAG/DETIN · 2023–2026", nome, cargo, uma frase de apresentação e a faixa **Legenda** com números calculados dos dados: atividades, itens no Relatório GETAG 2025, atividades de autoria, frentes.
1. **Em resumo**: as quatro frentes em grade de fios (nome, frase, quantas atividades, link para a lista já filtrada).
2. **Destaques**: mosaico de seis cartões. Sugestão: georreferenciamento e plantas de todas as escolas, mapa administrativo 2026, os três painéis de autoria e a Gestão de Contratos.
3. **Do estado à escola** (opcional): a descida de mapas do currículo, com os mapas da SEDUC (Amazonas → Manaus → coordenadoria → planta). Mostra a escala do trabalho sem texto técnico.
4. **Todas as atividades**: cartões agrupados por frente, com filtro por frente, atuação e situação guardado no endereço (dá para mandar um link já filtrado). No fim, um **quadro geral** em tabela (atividade, período, atuação, situação, item do relatório), bom para imprimir.
5. **Em andamento**: o que segue em 2027, só com o que está nos documentos: SISPAGE, Avaliação Contínua (manutenção e migração), painéis web em validação, Padrão Mínimo em desenvolvimento, Gestão de Contratos em homologação.
6. **Contato**, na faixa verde.

## Página de cada atividade (`/atividades/<slug>`), no molde da folha do currículo

Página própria, e não modal: cada atividade tem link para mandar e imprimir.

- **Abertura**: "Atividade 11 · Painéis de gestão · 2025", título, uma frase sobre o valor da entrega e os selos (atuação, situação, item do Relatório GETAG).
- **Fig. 01** em largura total; sem imagem, o mapa do Amazonas (como no currículo).
- **01 O que é**, **02 O que eu fiz**, **03 Entregas**, e ao lado a **Ficha** (período, atuação, situação, item do relatório, setor atendido, ferramentas, atividades relacionadas).
- **Pranchas**: as demais imagens, com ampliação.
- **Faixa verde**: anterior, próxima e volta à lista.

## Campos de cada atividade (um arquivo só, `src/data/atividades.ts`)

| Campo | Obrigatório | Exemplo |
| --- | --- | --- |
| `slug` | sim | `bi-plano-de-gestao-escolar` |
| `titulo` | sim | BI Plano de Gestão Escolar + R3G |
| `frente` | sim | `paineis` |
| `resumo` | sim | Uma frase sobre o valor, para o cartão e a abertura |
| `periodo` | sim | 2025 |
| `situacao` | sim | Em uso |
| `atuacao` | sim | Autoria |
| `itemRelatorio` | não | 2.23 |
| `setor` | não | Núcleo de Inteligência e Gestão (NIG) |
| `descricao` | sim | O que é (2 a 4 frases) |
| `papel` | sim | O que eu fiz, em primeira pessoa |
| `entregas` | sim | Lista curta |
| `ferramentas` | sim | Power BI, DAX, Power Query |
| `imagens` | não | `{ arquivo, largura, altura, alt, legenda, ficticia?, creditos? }` |
| `relacionadas` | não | Slugs de outras atividades |
| `destaque` | não | Entra no mosaico da página inicial |

A ordem do arquivo é a ordem do site. Adicionar uma atividade = acrescentar um objeto e pôr as imagens na pasta. Um verificador no `prebuild` barra o build se faltar campo, se a imagem não existir ou se o texto tiver colchetes pendentes.

## Técnica

- Mesma stack do currículo (Next 16, React 19, Tailwind 4, `next/font`), com `next/image`, ESLint, `noindex` e `@media print`.
- **Imagens**: só as versões tratadas (as do currículo, mais o mapa geral das CDEs desfocado), numa pasta nova servida pelo site. As versões sem tratamento e os originais saem de `public/`, porque tudo em `public/` fica acessível por endereço, mesmo sem link.
- O scaffold atual (21 arquivos `.ts`, gerador de registro, validação) é substituído pelo arquivo único de dados. O protótipo HTML e a documentação ficam como estão.
- Deploy como projeto separado na Vercel.
