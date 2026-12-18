# Inventário das atividades na SEDUC-AM (etapa 2)

Feito em 18/12/2026 para o site de atividades. Só entram atividades da SEDUC-AM (GETAG/DETIN). Ficam de fora a monografia, a comunidade Centenário, a bacia do São Raimundo, o mapa de APP do Dom Pedro I e as rotas fluviais da SEMED (Parte II do relatório), além de todo conteúdo pessoal e acadêmico.

**Fontes:** `RELATORIO_DE_ATIVIDADES.md` (Parte I, seções 2 a 8 e 10), `RELATÓRIO_GETAG_2025.pdf`, `Atuação de Márcio Lobato — projetos GETAG 2025 e geoprocessamento 2023–2026.pdf`, `ESTUDO_DOS_PROJETOS.md` e as imagens de `public/atividades/`, comparadas com as versões tratadas do currículo (`curriculo_marcio_lobato/public/projetos/`). Nenhum dado abaixo foi inferido: o que falta está em "Lacunas".

## 1. Visão geral

- **24 atividades internas**: 13 itens do Relatório GETAG 2025 (3 sistemas, 5 frentes de geoprocessamento, 5 painéis de BI), 8 trabalhos de cartografia e geoprocessamento de 2023 a 2026 fora do relatório e 3 migrações para a web de 2026.
- **Atuação**: 6 de autoria, 7 de execução, 8 de participação, 2 de manutenção, 1 de apoio.
- **Imagens**: 14 atividades têm imagem (36 no total); 10 não têm.

## 2. Atividades

Legenda das colunas: **Item** = item do Relatório GETAG 2025; **Imagens** = quantidade e versão a usar (ver seção 3).

### Sistemas

| # | Atividade | Período | Atuação | Item | O que eu fiz | Tecnologias | Resultado / entrega | Imagens |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Mapa Digital de Escolas SEDUC | 2025 | Participação | 1.10 | Frente de dados geoespaciais: a localização das escolas que o mapa público mostra vem da base que ajudei a georreferenciar e manter | GeoServer, QGIS | Dados geoespaciais das escolas usados no mapa público, integrado ao site oficial da SEDUC | 0 |
| 2 | SISPAGE — Painéis de Gestão | em andamento | Manutenção | 1.12 | Gerencio e alimento o sistema: cadastro dos painéis de BI, organização por área, gestão dos acessos | SISPAGE, Power BI | Painéis cadastrados e organizados por área; permissões liberadas, ajustadas e revisadas | 0 |
| 3 | Portal GEO | 2025 | Participação | 1.14 | Não desenvolvi o sistema. Fiz os testes e produzi o conteúdo que o portal disponibiliza: plantas, coordenadas e dados estruturais das escolas | QGIS, GeoServer | Testes do portal; plantas, coordenadas e dados estruturais das escolas | 0 |

### Geoprocessamento 2025 (Relatório GETAG)

| # | Atividade | Período | Atuação | Item | O que eu fiz | Tecnologias | Resultado / entrega | Imagens |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | Mapeamento das CDE's e CRE's | 2025 | Participação | 2.10 | Mapeamento das coordenadorias distritais e regionais, coleta no KoBo Toolbox e consolidação das coordenadas em mapa digital | KoBo Toolbox, QGIS | Coordenadas das coordenadorias da capital e do interior; mapa de escolas e alunos por coordenadoria regional (02/04/2025) | 1 (currículo, créditos desfocados) |
| 5 | Escolas em Risco Ambiental | 2025 | Participação | 2.11 | Identificação das escolas em áreas de risco, cruzando dados da CPRM e da Defesa Civil do Amazonas com a base de escolas | QGIS | Cruzamento da base de escolas com as áreas de risco (inundação, erosão, deslizamento) | 0 |
| 6 | Atualização de Dados no Servidor — GeoServer | 2025 | Participação | 2.12 | Novas coordenadas, gestão de localizações inativas, dados estatísticos, territoriais e de infraestrutura das escolas | GeoServer, PostgreSQL, PostGIS, SQL | Base de escolas atualizada no GeoServer, fonte da produção cartográfica de 2025 | 0 |
| 7 | Produção Cartográfica | 2025 | Execução | 2.13 | Executei a frente: mapas técnicos e temáticos, plantas topográficas e plantas de situação e localização | QGIS, GeoServer | Os produtos de 2025 das atividades 4, 17, 18, 19 e 20 pertencem a esta frente | 0 próprias |
| 8 | Estudos Espaciais | 2025 | Participação | 2.14 | Com a equipe, análise de cobertura vegetal e áreas verdes de três escolas, com validação e integração ao GeoServer | QGIS, GeoServer | Levantamento da vegetação das três escolas integrado ao GeoServer | 0 |

### Painéis de BI 2025 (Relatório GETAG)

Todos continuam em uso no Power BI. Os números internos que as capturas mostram não vão para o site (seção 3).

| # | Atividade | Período | Atuação | Item | O que eu fiz | Tecnologias | Resultado / entrega | Imagens |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 9 | BI Dados Educacionais | 2025 | Apoio | 2.17 | Processamento dos dados que alimentam o painel | Power BI, Power Query, DAX, Python, SQL | Dados tratados para o painel de indicadores (escolas, alunos, IDEB, localização) | 1 (currículo, fictícia) |
| 10 | BI Acompanhamento de Avaliação Contínua | em andamento | Manutenção | 2.20 | Atualizo o painel e estou levando-o para a web | Power BI, DAX | Painel atualizado (setor solicitante DEGESC/NIG); migração para a web em andamento | 1 (currículo, fictícia) |
| 11 | BI Plano de Gestão Escolar + R3G | 2025 | Autoria | 2.23 | Criei o painel, que atende ao Núcleo de Inteligência e Gestão (NIG) | Power BI, DAX, Power Query | Painel com status, estágios e cronogramas das ações por tipo de plano; edição 2026 em uso | 1 (currículo, fictícia) |
| 12 | BI Monitoramento Pacto de Recomposição | 2025 | Autoria | 2.24 | Criei o painel das ações do Pacto Nacional pela Recomposição das Aprendizagens | Power BI, Google Forms, Google Sheets, DAX, Power Query | Painel por indicador e por escola, com dados dos formulários do NGC | 1 (currículo, fictícia) |
| 13 | BI Monitoramento do Programa das Adolescências | 2025 | Autoria | 2.25 | Criei o painel dos Clubes de Aprendizagem | Power BI, Google Forms, Google Sheets, DAX, Power Query | Painel por indicador e por escola, com visão consolidada da rede | 1 (currículo, fictícia) |

### Cartografia e geoprocessamento fora do relatório (2023 a 2026)

| # | Atividade | Período | Atuação | O que eu fiz | Tecnologias | Resultado / entrega | Imagens |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 14 | Georreferenciamento e plantas cartográficas de todas as escolas da SEDUC | 2023–2025 | Execução | Georreferenciei e fiz as plantas de todas as escolas, uma a uma. Projeto mais extenso do período | QGIS, Google Earth Engine, GeoServer | Plantas no padrão da atividade 17; coordenadas da base do GeoServer; as plantas alimentaram o Portal GEO | 0 próprias |
| 15 | Mapeamento e georreferenciamento das escolas da capital e do interior | 2023–2025 | Execução | Localização conferida no Google Earth, coordenadas tratadas no ArcGIS Pro, base no PostgreSQL e publicada no GeoServer | Google Earth, ArcGIS Pro, PostgreSQL, GeoServer | Coordenadas das escolas de Manaus e do interior, que ampliaram a cobertura da base | 0 |
| 16 | Criação e gerenciamento do GeoServer da SEDUC | 2023–2025 | Participação | Participei da criação e do gerenciamento do servidor, carregando dados internos e externos | GeoServer, PostgreSQL, PostGIS, SQL | Camadas institucionais e externas no servidor; a mesma base recebeu as atualizações de 2025 (atividade 6) | 0 |
| 17 | Plantas de localização das escolas | 2023–2025 | Execução | Fiz as plantas de localização das escolas | QGIS | Plantas em escala 1:500 com loteamento, vértices, coordenadas UTM, áreas e perímetro (dados vetoriais de 20/05/2025) | 4 (currículo, créditos desfocados) |
| 18 | Mapa de coordenadorias SEDUC | 2023–2025 (mapa de 29/04/2025) | Participação | Participei da criação do mapa | QGIS | Mapa administrativo das coordenadorias em Manaus, com escolas e sedes | 1 (currículo, créditos desfocados) |
| 19 | Mapa de coordenadorias de Manaus e coordenadorias regionais | 2023–2025 (mapas de 01 e 02/10/2025) | Execução | Fiz o mapa geral das sete CDEs, um mapa para cada CDE e o mapa regional | QGIS | 8 mapas de Manaus; mapa regional de 17/11/2025 fora da pasta | 7 (currículo, créditos desfocados) + 1 a tratar |
| 20 | Mapa indígena e educação SEDUC | 2023–2025 (mapa de 11/11/2025) | Execução | Fiz o mapa das escolas indígenas da rede estadual | QGIS | Mapa com escolas sobre as terras indígenas, mapas auxiliares e tabela de povos por município | 1 (currículo, créditos desfocados) |
| 21 | Mapa administrativo SEDUC | 2026 | Execução | Fiz o mapa; nos créditos impressos, a produção cartográfica é minha | QGIS | Mapa administrativo 2026, em altíssima resolução para impressão em grande formato | 1 (currículo, créditos desfocados) |

### Migração para a web (2026, em desenvolvimento)

Os sistemas antigos continuam sendo os oficiais, em uso, até a validação das áreas.

| # | Atividade | Situação | Atuação | O que eu fiz | Tecnologias | Resultado / entrega | Imagens |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 22 | Painéis web das Políticas Educacionais (Recomposição e Escola das Adolescências) | publicado para validação | Autoria | Central de painéis, os dois painéis, o tratamento dos dados e a ferramenta que atualiza o site; testei cada medida contra o Power BI | Vite, ECharts, JavaScript, Python, SQL, DAX, Supabase, Vercel, Git, FigCraft | Mesmos indicadores do Power BI, com filtro cruzado, tabela de escolas com busca, tema escuro e celular; corrige escolas homônimas e envios repetidos | 5 (currículo, fictícias) |
| 23 | Padrão Mínimo dos Ambientes Escolares (web) | em desenvolvimento | Autoria | Migração inteira: inventário do Power BI, protótipos (36 telas), site, testes e a ferramenta bi-consulta (Python, lê o `.pbix`) | Vite, ECharts, JavaScript, Python, SQL, DAX, Vercel, Git, FigCraft | Inventário achou três problemas do Power BI, corrigidos; regras novas aprovadas; desenho no modelo de painéis da SEDUC (30/11/2026) | 5 (currículo, fictícias) |
| 24 | Gestão de Contratos DETIN | em homologação desde 24/11/2026 | Autoria | Desenvolvi sozinho, da arquitetura e do banco às telas e aos testes | Next.js, TypeScript, PostgreSQL, Docker, Vercel, Git, FigCraft | Substitui o Apps Script sem mudar telas e regras; 80 telas de protótipo; totais iguais aos do sistema antigo; 22 páginas conferidas de 360 a 1440 px; WCAG A e AA | 5 (fictícias, iguais nas duas pastas) |

## 3. Imagens: o que mostram e o que fazer

As imagens em `public/atividades/` estão **sem tratamento**. O currículo já tem versões tratadas das mesmas imagens: comparei pixel a pixel e a diferença está exatamente nos pontos sensíveis.

| Imagens | Problema na versão de `public/atividades/` | Sugestão |
| --- | --- | --- |
| 12 mapas e 4 plantas (atividades 4, 17, 18, 19, 20, 21) | Quadro de créditos com os nomes da equipe, inclusive o gerente da GETAG (e o diretor, no mapa administrativo) | Usar as versões do currículo, com o quadro desfocado menos o seu nome |
| `mapa-cdes-manaus.webp` (visão geral das CDEs, atividade 19) | Mesmo quadro de créditos, e **não há versão tratada** no currículo | Desfocar o quadro (canto inferior direito) do mesmo jeito, ou deixar de fora |
| Mapa regional de 17/11/2025 (só no histórico do git) | Não conferido; deve ter o mesmo quadro | Recuperar, gerar a versão web e desfocar, se você quiser usá-lo |
| 5 painéis do Power BI (atividades 9 a 13) | Números internos reais; no BI Dados Educacionais, o seu nome completo como usuário | Usar as versões do currículo, com dados fictícios e "Conta de demonstração" |
| 5 telas dos painéis web (atividade 22) | Números reais, e a tabela de escolas mostra nomes de escolas com a situação de cada uma | Usar as versões do currículo (1600 × 826, fictícias) |
| Padrão Mínimo (atividade 23): Power BI, resumo, escolas, celular | Números reais | Usar as versões do currículo, fictícias |
| Contratos (atividade 24) | Já são fictícias (iguais nas duas pastas) | Usar como estão, com o aviso "Dados fictícios" |
| Plantas: nome da escola, código SIGEAM, endereço, áreas | Dados de escola pública, sem pessoas | Pode usar (o currículo já publica) |

Também ficam fora do site: as capturas repetidas da pasta 06, a captura do README do Padrão Mínimo (mostra um caminho do computador), os arquivos originais pesados e os `relatorio.md`/`imagens.md` de `public/`. As imagens de 1600 px do `prototipo/imagens/` são idênticas às tratadas do currículo; as de 2400 px ou mais não foram conferidas e só entram depois de verificadas.

## 4. Informações que não vão para o site

- Números internos dos painéis (ações, escolas respondentes, participação, conformidade, tabela "Power BI × web") e do mapa administrativo.
- Nomes de chefias e colegas (créditos dos mapas, inclusive "Diego Silva, Rafael Jesus" do mapa administrativo): no texto, "com a equipe de geoprocessamento".
- Endereços das versões em homologação e de validação, percentuais do ProjectFlow e prazos internos, salvo decisão sua.

## 5. Lacunas (preciso da sua resposta)

1. **Cargo**: "Técnico em Geoprocessamento" (maioria dos mapas) ou "Analista de Geoprocessamento" (mapa indígena)?
2. **Tamanho do trabalho**: quantas escolas você georreferenciou e quantas plantas fez (atividades 14 e 17)? Os documentos dizem só "todas as escolas". Sem esse número, o site não cita quantidade.
3. **Item 2.15, Disponibilização dos Dados** (planilha e memoriais das 615 escolas): você participou? Se sim, entra como atividade.
4. **Coordenadorias**: manter duas atividades (mapa de 29/04/2025 e série de outubro de 2025) ou juntar numa só? E o mapa regional de 17/11/2025: usar?
5. **Períodos**: os mapas de coordenadorias e o indígena passam de "2023–2025" para "2025" (data impressa)? O BI Plano de Gestão passa de "2025" para "2025–2026" ou "em andamento" (a captura é da edição 2026)?
6. **Atuação**: mapa administrativo 2026, "execução" ou "autoria" (o crédito de produção cartográfica é só seu)? BI Dados Educacionais: só "apoio" ou houve mais (você aparece como gestor de contas na versão web)?
7. **Situação das migrações hoje**: Contratos continua em homologação? Os painéis web continuam em validação? Posso citar o prazo do Padrão Mínimo (05/02/2027)?
8. **Ferramentas a confirmar**: PostGIS e SQL na base do GeoServer (atividades 6 e 16); DAX e Power Query nos painéis 10 e 11; sensoriamento remoto nos Estudos Espaciais (8).
9. **Imagens das 10 atividades sem imagem**: você tem algo para enviar (tela do Mapa Digital, do SISPAGE sem nomes, do Portal GEO, do GeoServer, mapa de risco ou de vegetação)? Sem imagem, a página usa o mapa do Amazonas, como no currículo.
10. **Uso de cada entrega**: além de NIG, NGC e DEGESC/NIG, você sabe que áreas usam os mapas e plantas (processos, obras, planejamento)? Só entra o que você confirmar.
