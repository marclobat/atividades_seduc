# Padrão Mínimo de Qualidade dos Ambientes Escolares

Captura de 17/12/2026 em https://github.com/getag4ver/padrao_minimo (repositório privado).

## O projeto, pelo que o repositório diz

Site que vai **substituir o relatório do Power BI** do Padrão Mínimo, que trata da conformidade 5S das escolas. Feito com **Vite, JavaScript e ECharts**, publicado na Vercel e versionado com Git. Segue a arquitetura dos Painéis NGC.

O repositório tem duas partes:

| Parte | O que é | Onde |
| --- | --- | --- |
| Site | painel com filtros, indicadores, gráficos e tabelas | `web/` |
| bi-consulta | ferramenta Python que lê o arquivo `.pbix` e gera os dados do site | `src/bi_consulta/` |

A ferramenta `bi` tem comandos para resumo, tabelas, esquema, medidas DAX, Power Query, relacionamentos, relatório, imagens, tema, SQL e documentação automática.

Linguagens do repositório: Python 43,1% · JavaScript 39,1% · CSS 15,3% · HTML 2,5%. Contribuidores: marclobat (Márcio Lobato) e getag4ver.

No ProjectFlow: **THGQ4KG · Dashboard Padrão Mínimo de qualidade · Em andamento · 82% · 5 tarefas · prazo 05/02/2027**. O README diz "Fase 0 (ambiente) pronta", o que não bate com os 82% do ProjectFlow — vale alinhar.

## As imagens

| Arquivo | O que mostra |
| --- | --- |
| `01-repositorio-readme.webp` | O README do repositório, com a descrição do projeto, a tabela das duas partes e as instruções de ambiente. Capturado em 958 px: o repositório é privado, só abre no seu Chrome, então não deu para refazer em desktop no navegador em nuvem. Como é uma página de texto, o layout não quebrou |

## O que falta

Não há captura do painel em si. O repositório é privado e não encontrei URL de publicação no README. Para o relatório, preciso de uma destas:

1. O endereço do painel publicado na Vercel, se já existir.
2. O painel rodando em `localhost:5173` — você abre e eu capturo, se for pelo Chrome.
3. Um print feito por você.

A captura do README sozinha não serve para portfólio: mostra que o projeto existe, não o que ele entrega.

**A ferramenta `bi-consulta` merece destaque próprio no relatório.** Ler um `.pbix`, extrair medidas DAX, Power Query, relacionamentos e tema, e gerar os dados do site novo é exatamente o que torna a migração repetível em vez de artesanal. É a parte mais interessante tecnicamente e a que menos aparece numa tela.
