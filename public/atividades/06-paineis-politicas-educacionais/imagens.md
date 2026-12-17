# Painéis de Monitoramento — Políticas Educacionais

Capturas de 17/12/2026, em **modo claro** e **layout desktop (viewport 1920 px, imagem 1527 × 789)**, feitas em https://monitoramentopoliticaseducacionais.vercel.app/

> Versão refeita. As primeiras capturas saíram num viewport de 958 px, que é largura de tablet: os painéis caíam no breakpoint estreito e empilhavam tudo numa coluna. O desktop é outro layout — o hub vira um círculo central com os cards ao redor, os KPIs ficam lado a lado e os gráficos em três colunas.

Hub da SEDUC-AM que reúne os painéis das políticas educacionais, desenvolvido pelo DETIN/GETAG. Fonte de dados: NGC. Última atualização mostrada no site: 03/11/2026.

Três dos painéis do hub correspondem a projetos seus no ProjectFlow:

| Painel | Projeto no ProjectFlow | Fator | Situação no hub |
| --- | --- | --- | --- |
| Recomposição das Aprendizagens | O8O2S59 · Concluído 100% | Migração (Power BI → web) | No ar, 369 escolas |
| Escola das Adolescências | PJXRDEE · Concluído 100% | Migração (Power BI → web) | No ar, 333 escolas |
| Avaliações Contínuas | OXQY2HO · Não iniciado 0% | Migração (Power BI → web) | **Ainda em Power BI**, marcado como "painel externo" |

## As imagens

| Arquivo | O que mostra |
| --- | --- |
| `01-hub-paineis-monitoramento.webp` | A home do hub no layout desktop: a Recomposição como círculo central em destaque e os outros cinco painéis em cards nas laterais. Avaliações Contínuas e Escolas Conectadas abrem como painel externo; Toda Matemática, Amazonas+ Alfabetizado e Escola em Tempo Integral aparecem como indisponíveis |
| `02-recomposicao-visao-geral.webp` | Visão geral da Recomposição: 62,8% em Estruturado ou Consolidado, pontuação média 2,74 de 4, 369 escolas. Abaixo, os quatro status lado a lado com o gráfico de barras empilhadas por indicador |
| `03-recomposicao-desempenho-por-indicador.webp` | Seção "Desempenho por indicador" com os três gráficos em linha: progressão dos indicadores (80,5% Busca Ativa a 48,8% Ampliação do Tempo), progressão por coordenadoria e o radar de pontuação média. Em seguida, o início da tabela de status por indicador |
| `04-recomposicao-tabela-de-escolas.webp` | Aba Tabela de escolas no desktop: tabela real, com uma coluna por indicador e o status de cada escola, busca e ordenação por coluna. No layout estreito isso virava cartões empilhados |
| `05-adolescencias-visao-geral.webp` | Visão geral da Escola das Adolescências: 333 escolas, nível pedagógico 2,53, nível dos clubes 2,38, progressão 93 abaixo e 240 acima do nível. Abaixo, implementação dos clubes por eixo, nível por coordenadoria e nível por município, em três colunas |
| `06-adolescencias-clubes.webp` | Aba Clubes: níveis dos seis indicadores dos clubes em barras empilhadas, ao lado do radar de nível médio por indicador |
| `07-avaliacoes-continuas-power-bi-antes.webp` | O painel de Avaliações Contínuas como está hoje, ainda em Power BI: 308 escolas, 352.429 alunos, 280.332 avaliados, 80% de participação. Fonte: SEAP/NGC, atualizado em 18/09/2026 |

## Por que a imagem 07 importa

Ela é o **antes** da migração. As imagens 02 a 06 são painéis que já saíram do Power BI e viraram site próprio; a 07 é o mesmo tipo de painel ainda na ferramenta antiga, dentro do mesmo hub, aberto como link externo. Pôr as duas lado a lado no relatório mostra a migração acontecendo, e não só o resultado — é o argumento mais forte do conjunto.

Vale reparar que o painel novo não é o antigo reconstruído: ele tem explicação de cálculo em cada indicador, filtro cruzado por clique, navegação por teclado nos gráficos e tema claro/escuro. Isso é trabalho de produto, não de conversão.

## A confirmar com você

- Qual foi exatamente o seu papel em cada um: tratamento de dados, modelagem, front-end, design, tudo?
- O hub em si (a home) também é seu, ou só os painéis internos?
- Quer capturas de mais telas — aba Descrições e escolas, aba Pedagógico, aba Tabela de escolas das Adolescências, a gaveta de Filtros aberta?
- As imagens saem em 1527 px de largura. Dá para capturar mais largo se precisar para impressão.
