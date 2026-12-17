# Portfólio — Márcio Victor Neves Lobato

Material reunido para o site de portfólio em Next.js. Cada pasta tem um relatório em markdown, pronto para ser entregue a uma IA montar a página, e as imagens correspondentes já otimizadas em WebP.

## O que tem aqui

| Pasta | Conteúdo | Imagens |
| --- | --- | --- |
| `00-projeto-do-site/` | Prompt para abrir o projeto Next.js no VS Code, já com as 21 atividades da SEDUC como conteúdo inicial | — |
| `01-atuacao-getag-2025/` | Sua atuação nos projetos do Relatório Anual GETAG 2025 e nos trabalhos de geo de 2023–2026 | — |
| `02-tcc-mineracao-ouro-humaita/` | Monografia sobre a mineração de ouro em Humaitá (AM) | 3 mapas |
| `03-diagnostico-comunidade-centenario/` | Diagnóstico socioambiental da comunidade Centenário, Itacoatiara (AM) | 2 mapas + 1 croqui |
| `04-bacia-sao-raimundo/` | Artigo sobre a bacia hidrográfica do São Raimundo, Manaus (AM) | 4 mapas |
| `05-mapa-localizacao-app-dom-pedro-i/` | Mapa de localização com evidência de APP para cliente privado, Manaus (AM) | 1 prancha + 1 detalhe |
| `06-paineis-politicas-educacionais/` | Painéis de monitoramento das políticas educacionais da SEDUC-AM — Recomposição, Escola das Adolescências e Avaliações Contínuas | 8 capturas |
| `07-padrao-minimo-ambientes-escolares/` | Site que substitui o relatório Power BI do Padrão Mínimo (Vite + ECharts + ferramenta Python de leitura de .pbix) | 1 captura — falta o painel |
| `08-gestao-de-contratos-detin/` | BI de contratos e pagamentos do DETIN | aguardando o HTML |

Total: 11 peças cartográficas de autoria própria, da escala estadual à escala do lote, mais 9 capturas dos painéis web.

As pastas 06 a 08 ainda não têm `relatorio.md`: trazem um `imagens.md` com o que cada captura mostra e o que falta confirmar. Os relatórios saem quando você devolver a aba `A preencher` da planilha.

A versão viva do item 01 está em https://claude.ai/artifact/8HP1JCwxDGvtuwhzHPScXa — a cópia aqui é um instantâneo em markdown.

## Como usar

Para montar cada página do site, entregue à IA o `relatorio.md` da pasta junto com as imagens dela. Cada relatório já traz: ficha técnica, resumo curto para card, resumo médio para abertura de página, descrição de cada imagem com legenda e texto alternativo, sugestão de ordem na página e os campos prontos do modelo de dados.

O `04-bacia-sao-raimundo/relatorio.md` traz também uma seção com linhas prontas para currículo, em três tamanhos, e o `05-mapa-localizacao-app-dom-pedro-i/relatorio.md` traz a sua.

## Pendências — leia antes de publicar

Cada relatório detalha as suas na última seção. Quatro pontos pedem decisão sua.

**Autoria.** A Centenário tem 10 autores e a São Raimundo não traz lista de autores no PDF. Confirme com os coautores ou com o professor como creditar num portfólio pessoal, e confirme a versão final com autoria registrada antes de se declarar coautor em currículo.

**Dados que não batem na fonte.** O artigo da São Raimundo é um rascunho: tem as colunas de percentual da Tabela 1 invertidas, dois valores incompatíveis para a área da bacia e "Fonte: IBGE" nos mapas quando o texto credita SEMMAS e MapBiomas. Não publique esses números sem corrigir.

**Sensibilidade.** O mapa de organização da Centenário marca cada casa de uma comunidade em disputa fundiária aberta. Decidir se ele vai para um site público não é decisão só sua — vale conversar com os coautores.

**Terceiros na prancha do Dom Pedro I.** A versão da pasta 05 é a assinada: traz a assinatura manuscrita do responsável técnico, o número do CREA, o da ART e o logotipo do cliente. Peça uma versão sem assinatura, ou publique só o recorte de detalhe, e confirme com o cliente se o trabalho pode aparecer em portfólio público.

## Sobre as imagens

Todas em WebP, prontas para `next/image`. Não há imagens de pessoas em nenhuma pasta.

| Arquivo | Dimensões |
| --- | --- |
| Mapas do TCC de Humaitá | 2048 × 1448 |
| Localização e organização da Centenário | 2048 × 1448 |
| Croqui manual da Centenário | 1678 × 1175 |
| Ordem de canais e APP da São Raimundo | 1298 × 921 |
| Uso do solo 2011 da São Raimundo | 1600 × 1131 |
| Uso do solo 2021 da São Raimundo | 2048 × 1448 |
| Prancha do Dom Pedro I | 2048 × 1447 |
| Detalhe do Dom Pedro I | 1895 × 1438 |

As da São Raimundo estão na resolução máxima disponível no PDF de origem. Se você tiver os projetos no QGIS, vale reexportar os quatro a 2048 px de largura para o site — e aproveitar para corrigir a fonte nos créditos.
