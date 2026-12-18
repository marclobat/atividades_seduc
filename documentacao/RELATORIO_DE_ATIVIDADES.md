# Relatório de atividades — Márcio Lobato

**Projetos internos: GETAG/DETIN · SEDUC-AM · 2023 a 2026 · Projetos externos: trabalhos acadêmicos, órgão municipal e cliente privado · 2023 a 2026**

Elaborado em 16/12/2026 e atualizado em 17/12/2026: artigo sobre a comunidade Centenário publicado na Revista Verde Grande (seção 9.2), ferramentas e papéis que confirmei em 17/12/2026 (seções 6.1, 7 e 9), cinco trabalhos externos (seção 9), com as fotos de campo da comunidade Centenário e do mapeamento de rotas fluviais da SEMED, três migrações para a web em desenvolvimento (seção 8), separação entre projetos internos da SEDUC (Parte I) e externos (Parte II) e tags de tipo de trabalho, aplicativos e linguagens em cada atividade.

Este relatório reúne tudo o que fiz nos projetos da Gerência de Tecnologia de Apoio à Gestão (GETAG): sistemas, geoprocessamento, painéis de Business Intelligence (BI) e cartografia. Inclui também as migrações que estou fazendo do Power BI e do Apps Script para sistemas web. Essas versões web ainda estão em desenvolvimento, e os painéis e o sistema antigos continuam sendo os oficiais, em uso. Reúne ainda cinco trabalhos de fora da SEDUC: três da graduação em Geografia, um deles publicado como artigo científico em 2026, a participação no mapeamento de rotas fluviais da Secretaria Municipal de Educação (SEMED) e uma prancha técnica para um cliente privado. Por isso o relatório tem duas partes: a **Parte I** traz os projetos internos da SEDUC, e a **Parte II**, os projetos externos. Cada atividade traz as tags (tipo de trabalho, aplicativos e linguagens), o contexto do projeto, a minha atuação, as entregas, as imagens e, no fim, um bloco com os dados prontos para cadastrar no site de atividades.

**Fontes consultadas**

- *Relatório anual de projetos da GETAG 2025 e projeções para 2026* (`documentacao/RELATÓRIO_GETAG_2025.pdf`): descrição oficial de cada projeto.
- *Atuação de Márcio Lobato — projetos GETAG 2025 e geoprocessamento 2023–2026* (`documentacao/Atuação de Márcio Lobato….pdf`): qual foi o meu papel em cada item.
- Imagens em `public/atividades/`: capturas dos painéis, mapas e plantas, incluindo as datas, os créditos e as informações técnicas impressas em cada uma.
- Documentos de referência das quatro novas pastas (`public/atividades/02-…` a `05-…`, arquivo `relatorio.md` de cada uma), extraídos da monografia, do relatório da UFAM, do rascunho do artigo e da prancha original. Os números foram conferidos com as tabelas e as imagens.
- Artigo publicado sobre a comunidade Centenário: "Entre rios, portos e cidade: a comunidade Centenário e as injustiças espaciais no município de Itacoatiara (AM – Brasil)", *Revista Verde Grande: Geografia e Interdisciplinaridade*, v. 8, n. 2, 2026 ([doi.org/10.46551/rvg26752395202620436](https://doi.org/10.46551/rvg26752395202620436)). Na atividade 26, o artigo prevalece quando diverge do relatório da UFAM de 2024.
- Fotos de campo enviadas por mim: a visita à Escola Municipal Sílvio Romero, no mapeamento de rotas fluviais da SEMED, e duas fotos do campo na comunidade Centenário. As datas vêm dos metadados das fotos.
- Repositórios e documentação dos três projetos web, em `D:\repositorio\projetos` (`politicas_educacionais`, `padrao_minimo` e `gerenciamento_contrato`): README, planos de migração, inventário do Power BI, conferência dos números, relatórios de entrega e as telas dos protótipos no FigCraft (`docs/prototipos`). As linguagens e bibliotecas das tags vêm do `package.json` e do `requirements.txt` de cada um.
- Currículo (`D:\repositorio\projetos\curriculo_marcio_lobato`): os dados dos projetos (`src/data/`) e as respostas que dei em 17/12/2026 sobre ferramentas, papéis e autorizações (`docs/briefing.md`). É a fonte das tags das atividades de geoprocessamento e cartografia da SEDUC, do BI Dados Educacionais, da bacia do São Raimundo, do mapa de APP e do mapeamento da SEMED.

---

## 1. Resumo

Atuei em **29 atividades**: **24 internas da SEDUC** e **5 externas**.

- **Projetos internos (Parte I).** Treze constam no Relatório GETAG 2025, oito são trabalhos de geoprocessamento e cartografia de 2023 a 2026 que não aparecem no relatório e três são migrações para a web, de 2026, ainda em desenvolvimento.
- **Projetos externos (Parte II).** Três trabalhos acadêmicos da graduação em Geografia, iniciados em 2024, a participação no mapeamento de rotas fluviais da SEMED, de 2023, e um projeto para cliente privado, de 2025.
- **Publicação científica.** O diagnóstico da comunidade Centenário (atividade 26) virou artigo na *Revista Verde Grande*, da Unimontes, em 31/08/2026. Sou o terceiro de cinco autores, e o artigo traz o mapa de localização que fiz.

> **Power BI e Apps Script em uso, web em desenvolvimento.** Três atividades da seção 8 levam para a web o que hoje funciona no Power BI (os painéis da Recomposição, da Escola das Adolescências e do Padrão Mínimo) e no Apps Script (a Gestão de Contratos). A Avaliação Contínua também está sendo migrada. Os antigos **não foram descartados**: continuam sendo os oficiais, em uso. As versões web estão em desenvolvimento ou em homologação e só devem substituí-los depois de validadas.

| Origem | Frente | Atividades | No Relatório GETAG 2025 |
| --- | --- | ---: | --- |
| Interno (SEDUC) | Sistemas | 3 | Itens 1.10, 1.12 e 1.14 |
| Interno (SEDUC) | Geoprocessamento | 5 | Itens 2.10 a 2.14 |
| Interno (SEDUC) | Business Intelligence | 5 | Itens 2.17, 2.20, 2.23, 2.24 e 2.25 |
| Interno (SEDUC) | Cartografia (fora do relatório) | 8 | — |
| Interno (SEDUC) | Migração para a web (em desenvolvimento) | 3 | — |
| **Interno (SEDUC)** | **Subtotal** | **24** | 13 itens |
| Externo | Trabalhos acadêmicos (graduação em Geografia) | 3 | — |
| Externo | Órgão público municipal (SEMED) | 1 | — |
| Externo | Projeto para cliente privado | 1 | — |
| **Externo** | **Subtotal** | **5** | — |
| | **Total** | **29** | 13 itens |

| Tipo de atuação | Internos | Externos | Total | Atividades |
| --- | ---: | ---: | ---: | --- |
| Autoria | 6 | 2 | 8 | **Internos:** BI Plano de Gestão Escolar + R3G, BI Pacto de Recomposição, BI Programa das Adolescências, painéis web das Políticas Educacionais, Padrão Mínimo dos Ambientes Escolares (web), Gestão de Contratos DETIN. **Externos:** monografia sobre a mineração de ouro em Humaitá, mapa de localização com evidência de APP (Dom Pedro I) |
| Execução | 7 | 0 | 7 | **Internos:** Produção Cartográfica, georreferenciamento e plantas de todas as escolas, mapeamento das escolas da capital e do interior, plantas de localização, mapa de coordenadorias de Manaus e regionais, mapa indígena, mapa administrativo |
| Participação | 8 | 3 | 11 | **Internos:** Mapa Digital de Escolas, Portal GEO, CDEs e CREs, Escolas em Risco Ambiental, Atualização do GeoServer, Estudos Espaciais, criação do GeoServer, mapa de coordenadorias SEDUC. **Externos:** diagnóstico da comunidade Centenário, bacia do São Raimundo, mapeamento de rotas fluviais da SEMED |
| Manutenção | 2 | 0 | 2 | **Internos:** SISPAGE, BI Avaliação Contínua (que inclui a migração do painel para a web) |
| Apoio | 1 | 0 | 1 | **Internos:** BI Dados Educacionais |
| **Total** | **24** | **5** | **29** | |

### Quadro geral

A numeração segue a ordem do relatório: primeiro os 24 projetos internos, depois os 5 externos. As migrações para a web passaram a ser as atividades 22 a 24, e os projetos externos, as 25 a 29.

**Projetos internos da SEDUC (Parte I)**

| # | Atividade | Categoria | Período | Atuação | Item | Imagens |
| ---: | --- | --- | --- | --- | --- | ---: |
| 1 | Mapa Digital de Escolas SEDUC | Sistemas | 2025 | Participação | 1.10 | 0 |
| 2 | SISPAGE — Painéis de Gestão | Sistemas | em andamento | Manutenção | 1.12 | 0 |
| 3 | Portal GEO | Sistemas | 2025 | Participação | 1.14 | 0 |
| 4 | Mapeamento das CDE's e CRE's | Geoprocessamento | 2025 | Participação | 2.10 | 1 |
| 5 | Escolas em Risco Ambiental | Geoprocessamento | 2025 | Participação | 2.11 | 0 |
| 6 | Atualização de Dados no Servidor — GeoServer | Geoprocessamento | 2025 | Participação | 2.12 | 0 |
| 7 | Produção Cartográfica | Geoprocessamento | 2025 | Execução | 2.13 | 0 |
| 8 | Estudos Espaciais | Geoprocessamento | 2025 | Participação | 2.14 | 0 |
| 9 | BI Dados Educacionais | BI | 2025 | Apoio | 2.17 | 1 |
| 10 | BI Acompanhamento de Avaliação Contínua | BI | em andamento | Manutenção | 2.20 | 1 |
| 11 | BI Plano de Gestão Escolar + R3G | BI | 2025 | Autoria | 2.23 | 1 |
| 12 | BI Monitoramento Pacto de Recomposição | BI | 2025 | Autoria | 2.24 | 1 |
| 13 | BI Monitoramento do Programa das Adolescências | BI | 2025 | Autoria | 2.25 | 1 |
| 14 | Georreferenciamento e plantas cartográficas de todas as escolas da SEDUC | Cartografia | 2023–2025 | Execução | — | 0 |
| 15 | Mapeamento e georreferenciamento das escolas da capital e do interior | Cartografia | 2023–2025 | Execução | — | 0 |
| 16 | Criação e gerenciamento do GeoServer da SEDUC | Cartografia | 2023–2025 | Participação | — | 0 |
| 17 | Plantas de localização das escolas | Cartografia | 2023–2025 | Execução | — | 4 |
| 18 | Mapa de coordenadorias SEDUC | Cartografia | 2023–2025 | Participação | — | 1 |
| 19 | Mapa de coordenadorias de Manaus e coordenadorias regionais | Cartografia | 2023–2025 | Execução | — | 8 |
| 20 | Mapa indígena e educação SEDUC | Cartografia | 2023–2025 | Execução | — | 1 |
| 21 | Mapa administrativo SEDUC | Cartografia | 2026 | Execução | — | 1 |
| 22 | Painéis web das Políticas Educacionais (Recomposição e Escola das Adolescências) | BI (migração para a web) | 2026 · em desenvolvimento | Autoria | — | 5 |
| 23 | Padrão Mínimo dos Ambientes Escolares (web) | BI (migração para a web) | 2026 · em desenvolvimento | Autoria | — | 5 |
| 24 | Gestão de Contratos DETIN | Sistemas (migração para a web) | 2026 · em homologação | Autoria | — | 5 |

**Projetos externos (Parte II)**

| # | Atividade | Categoria | Período | Atuação | Item | Imagens |
| ---: | --- | --- | --- | --- | --- | ---: |
| 25 | Monografia: dinâmica espacial da mineração de ouro em Humaitá | Cartografia (acadêmico) | 2024 | Autoria | — | 3 |
| 26 | Diagnóstico socioambiental da comunidade Centenário (com artigo publicado) | Cartografia (acadêmico) | 2024–2026 | Participação | — | 5 |
| 27 | Diagnóstico e gestão da bacia do São Raimundo | Cartografia (acadêmico) | 2024 | Participação | — | 4 |
| 28 | Mapa de localização com evidência de APP — Dom Pedro I | Cartografia (cliente privado) | 2025 | Autoria | — | 2 |
| 29 | Mapeamento de rotas fluviais para a SEMED | Geoprocessamento (órgão municipal) | 2023 | Participação | — | 1 |

São **51 imagens** em 19 atividades: 36 em 14 atividades internas e 15 nas 5 externas. Dez atividades internas ainda não têm imagem (veja a seção 10).

### Como ler as tags

Cada atividade traz, logo abaixo da linha de categoria, três grupos de tags:

- **Tipo:** a natureza do trabalho (geoprocessamento, cartografia, Business Intelligence, ciência de dados, desenvolvimento web etc.).
- **Aplicativos:** os programas, plataformas e serviços que usei na minha parte do trabalho.
- **Linguagens:** as linguagens de programação e de consulta (Python, JavaScript, TypeScript, SQL, DAX, Power Query). Os trabalhos só de cartografia não têm linguagem, e aparecem com "—".

As tags descrevem a **minha parte** de cada atividade, e não o projeto inteiro. Vêm das fontes listadas no início: o texto dos relatórios, os documentos de cada trabalho, os repositórios dos projetos web e, nas atividades de geoprocessamento e cartografia da SEDUC, o currículo. As tags que pedem conferência estão na seção 10.

### Tags por atividade

**Projetos internos da SEDUC (Parte I)**

| # | Atividade | Tipo | Aplicativos | Linguagens |
| ---: | --- | --- | --- | --- |
| 1 | Mapa Digital de Escolas SEDUC | Geoprocessamento, Banco de dados | GeoServer, QGIS | — |
| 2 | SISPAGE — Painéis de Gestão | Gestão de sistemas, Business Intelligence | SISPAGE, Power BI | — |
| 3 | Portal GEO | Geoprocessamento, Cartografia, Testes de sistema | QGIS, GeoServer | — |
| 4 | Mapeamento das CDE's e CRE's | Geoprocessamento, Cartografia, Coleta de dados | KoBo Toolbox, QGIS | — |
| 5 | Escolas em Risco Ambiental | Geoprocessamento, Análise ambiental | QGIS | — |
| 6 | Atualização de Dados no Servidor — GeoServer | Banco de dados, Engenharia de dados, Geoprocessamento | GeoServer, PostgreSQL, PostGIS | SQL |
| 7 | Produção Cartográfica | Cartografia, Geoprocessamento | QGIS, GeoServer | — |
| 8 | Estudos Espaciais | Geoprocessamento, Sensoriamento remoto, Análise ambiental | QGIS, GeoServer | — |
| 9 | BI Dados Educacionais | Business Intelligence, Engenharia de dados | Power BI | DAX, Power Query (M), Python, SQL |
| 10 | BI Acompanhamento de Avaliação Contínua | Business Intelligence, Desenvolvimento web | Power BI | DAX |
| 11 | BI Plano de Gestão Escolar + R3G | Business Intelligence | Power BI | DAX, Power Query (M) |
| 12 | BI Monitoramento Pacto de Recomposição | Business Intelligence, Ciência de dados | Power BI, Google Forms, Google Sheets | DAX, Power Query (M) |
| 13 | BI Monitoramento do Programa das Adolescências | Business Intelligence, Ciência de dados | Power BI, Google Forms, Google Sheets | DAX, Power Query (M) |
| 14 | Georreferenciamento e plantas de todas as escolas | Geoprocessamento, Cartografia, Sensoriamento remoto | QGIS, Google Earth Engine, GeoServer | — |
| 15 | Mapeamento e georreferenciamento das escolas da capital e do interior | Geoprocessamento | Google Earth, ArcGIS Pro, PostgreSQL, GeoServer | — |
| 16 | Criação e gerenciamento do GeoServer da SEDUC | Banco de dados, Engenharia de dados | GeoServer, PostgreSQL, PostGIS | SQL |
| 17 | Plantas de localização das escolas | Cartografia, Geoprocessamento, Sensoriamento remoto | QGIS | — |
| 18 | Mapa de coordenadorias SEDUC | Cartografia | QGIS | — |
| 19 | Mapa de coordenadorias de Manaus e regionais | Cartografia | QGIS | — |
| 20 | Mapa indígena e educação SEDUC | Cartografia, Geoprocessamento | QGIS | — |
| 21 | Mapa administrativo SEDUC | Cartografia, Geoprocessamento | QGIS | — |
| 22 | Painéis web das Políticas Educacionais | Business Intelligence, Desenvolvimento web, Engenharia de dados, Ciência de dados, Prototipação | Power BI, Google Sheets, Supabase, Vite, ECharts, Vercel, Git, FigCraft | JavaScript, Python, SQL, DAX, HTML/CSS |
| 23 | Padrão Mínimo dos Ambientes Escolares (web) | Business Intelligence, Desenvolvimento web, Engenharia de dados, Ciência de dados, Prototipação | Power BI, Google Sheets, Vite, ECharts, Vercel, Git, FigCraft | Python, JavaScript, SQL, DAX, HTML/CSS |
| 24 | Gestão de Contratos DETIN | Desenvolvimento web, Banco de dados, Prototipação | Next.js, PostgreSQL, Docker, Vercel, Git, FigCraft, Google Apps Script | TypeScript, SQL, JavaScript |

**Projetos externos (Parte II)**

| # | Atividade | Tipo | Aplicativos | Linguagens |
| ---: | --- | --- | --- | --- |
| 25 | Monografia: mineração de ouro em Humaitá | Pesquisa acadêmica, Geoprocessamento, Cartografia | QGIS, Excel | — |
| 26 | Diagnóstico socioambiental da comunidade Centenário | Pesquisa acadêmica, Cartografia, Coleta de dados, Análise ambiental | QGIS, Google Maps, GPS portátil | — |
| 27 | Diagnóstico e gestão da bacia do São Raimundo | Pesquisa acadêmica, Geoprocessamento, Sensoriamento remoto, Análise ambiental, Cartografia | QGIS, Google Earth | — |
| 28 | Mapa de localização com evidência de APP — Dom Pedro I | Cartografia, Sensoriamento remoto, Análise ambiental | QGIS, ArcGIS Pro | — |
| 29 | Mapeamento de rotas fluviais para a SEMED | Geoprocessamento, Coleta de dados, Cartografia | ArcGIS Pro, GPS portátil | — |

### Índice de tags

Os números são os das atividades no quadro geral. As tags estão em ordem de frequência.

**Tipo de trabalho**

| Tipo de trabalho | Internos | Externos | Total |
| --- | --- | --- | ---: |
| `Geoprocessamento` | 1, 3, 4, 5, 6, 7, 8, 14, 15, 17, 20, 21 | 25, 27, 29 | 15 |
| `Cartografia` | 3, 4, 7, 14, 17, 18, 19, 20, 21 | 25, 26, 27, 28, 29 | 14 |
| `Business Intelligence` | 2, 9, 10, 11, 12, 13, 22, 23 | — | 8 |
| `Análise ambiental` | 5, 8 | 26, 27, 28 | 5 |
| `Engenharia de dados` | 6, 9, 16, 22, 23 | — | 5 |
| `Sensoriamento remoto` | 8, 14, 17 | 27, 28 | 5 |
| `Banco de dados` | 1, 6, 16, 24 | — | 4 |
| `Ciência de dados` | 12, 13, 22, 23 | — | 4 |
| `Desenvolvimento web` | 10, 22, 23, 24 | — | 4 |
| `Coleta de dados` | 4 | 26, 29 | 3 |
| `Pesquisa acadêmica` | — | 25, 26, 27 | 3 |
| `Prototipação` | 22, 23, 24 | — | 3 |
| `Gestão de sistemas` | 2 | — | 1 |
| `Testes de sistema` | 3 | — | 1 |

**Aplicativos**

| Aplicativo | Internos | Externos | Total |
| --- | --- | --- | ---: |
| `QGIS` | 1, 3, 4, 5, 7, 8, 14, 17, 18, 19, 20, 21 | 25, 26, 27, 28 | 16 |
| `GeoServer` | 1, 3, 6, 7, 8, 14, 15, 16 | — | 8 |
| `Power BI` | 2, 9, 10, 11, 12, 13, 22, 23 | — | 8 |
| `Google Sheets` | 12, 13, 22, 23 | — | 4 |
| `PostgreSQL` | 6, 15, 16, 24 | — | 4 |
| `ArcGIS Pro` | 15 | 28, 29 | 3 |
| `FigCraft` | 22, 23, 24 | — | 3 |
| `Git` | 22, 23, 24 | — | 3 |
| `Vercel` | 22, 23, 24 | — | 3 |
| `ECharts` | 22, 23 | — | 2 |
| `Google Earth` | 15 | 27 | 2 |
| `Google Forms` | 12, 13 | — | 2 |
| `GPS portátil` | — | 26, 29 | 2 |
| `PostGIS` | 6, 16 | — | 2 |
| `Vite` | 22, 23 | — | 2 |
| `Docker` | 24 | — | 1 |
| `Excel` | — | 25 | 1 |
| `Google Apps Script` | 24 | — | 1 |
| `Google Earth Engine` | 14 | — | 1 |
| `Google Maps` | — | 26 | 1 |
| `KoBo Toolbox` | 4 | — | 1 |
| `Next.js` | 24 | — | 1 |
| `SISPAGE` | 2 | — | 1 |
| `Supabase` | 22 | — | 1 |

**Linguagens**

| Linguagem | Internos | Externos | Total |
| --- | --- | --- | ---: |
| `DAX` | 9, 10, 11, 12, 13, 22, 23 | — | 7 |
| `SQL` | 6, 9, 16, 22, 23, 24 | — | 6 |
| `Power Query (M)` | 9, 11, 12, 13 | — | 4 |
| `JavaScript` | 22, 23, 24 | — | 3 |
| `Python` | 9, 22, 23 | — | 3 |
| `HTML/CSS` | 22, 23 | — | 2 |
| `TypeScript` | 24 | — | 1 |

---

## 2. Contexto: a GETAG e a equipe de geoprocessamento

A GETAG faz parte do Departamento de Tecnologia da Informação (DETIN) da SEDUC-AM. Segundo o relatório anual, é uma unidade multidisciplinar que concebe, desenvolve, implementa, monitora e aprimora soluções tecnológicas para os processos administrativos, educacionais e de gestão da Secretaria. O escopo reúne engenharia de software, análise de dados, geoprocessamento, business intelligence e automação de processos.

Esta seção vale para os projetos internos (Parte I). Faço parte da **equipe de geoprocessamento** e atuo também nos painéis de BI e em sistemas da gerência. Os mapas e plantas produzidos em 2025 e 2026 trazem a equipe nos créditos:

| Nome | Função nos créditos dos mapas |
| --- | --- |
| Helder Câmara | Diretor (mapa administrativo 2026) |
| Daniel Marques | Gerente da GETAG; aparece também como Engenheiro de Dados |
| Diego Silva | Analista de Geoprocessamento |
| **Márcio Lobato** | **Técnico em Geoprocessamento** na maior parte dos mapas; **Analista de Geoprocessamento** no mapa das escolas indígenas (11/11/2025) |
| Rafael Jesus | Técnico em Geoprocessamento |
| Rodrigo Oliveira | Técnico em Geoprocessamento |
| Eduardo Maia | Piloto de VANT (drone) |

No **mapa administrativo de 2026**, o crédito separa as funções: "Geoprocessamento, Vetorização e Plotagem: Diego Silva, Rafael Jesus e Márcio Lobato" e, no quadro de elaboração, **"Produção cartográfica: Márcio Lobato"**.

---

## 3. Linha do tempo pelas datas impressas nos produtos

A linha do tempo está separada em projetos internos e externos. A documentação informa só o intervalo "2023–2025" para os trabalhos de cartografia fora do relatório. As imagens, porém, trazem datas que ajudam a situar cada entrega. Nas migrações para a web (seção 8), as datas vêm da documentação dos projetos; nos projetos externos (seção 9), dos mapas e dos documentos de origem.

### 3.1 Projetos internos da SEDUC

| Data | Produto | Atividade |
| --- | --- | --- |
| 01/02/2025 | Processamento dos dados de escolas e alunos por coordenadoria regional | Mapeamento das CDE's e CRE's |
| 02/04/2025 | Mapa "Total de escolas e alunos matriculados por coordenadorias regionais" | Mapeamento das CDE's e CRE's |
| 29/04/2025 | Mapa administrativo das coordenadorias, com escolas e sedes | Mapa de coordenadorias SEDUC |
| 20/05/2025 | Dados vetoriais das plantas, processados por sensoriamento remoto | Plantas de localização das escolas |
| 01/10/2025 | Mapa administrativo das Coordenadorias Distritais (CDEs), visão geral | Mapa de coordenadorias de Manaus e regionais |
| 02/10/2025 | Mapas individuais das CDEs 01 a 07 | Mapa de coordenadorias de Manaus e regionais |
| 11/11/2025 | Mapa das escolas indígenas da rede estadual | Mapa indígena e educação SEDUC |
| 17/11/2025 | Mapa "Coordenadorias Regionais – SEDUC" (arquivo retirado da pasta; veja a seção 10) | Mapa de coordenadorias de Manaus e regionais |
| 2026 | Mapa administrativo da SEDUC | Mapa administrativo SEDUC |
| 31/08/2026 | Última atualização visível no Power BI do Padrão Mínimo (coleta 2026-02), o painel em uso | Padrão Mínimo dos Ambientes Escolares |
| 18/09/2026 | Última atualização visível no painel de Avaliação Contínua | BI Acompanhamento de Avaliação Contínua |
| 28/09/2026 | Início do repositório do novo sistema de Gestão de Contratos | Gestão de Contratos DETIN |
| 03/11/2026 | Carga de dados tratados que alimenta os painéis web da Recomposição e da Escola das Adolescências (data mostrada na central de painéis) | Painéis web das Políticas Educacionais |
| 18/11/2026 | Protótipo do Padrão Mínimo no FigCraft, com 36 telas | Padrão Mínimo dos Ambientes Escolares |
| 24/11/2026 | Gestão de Contratos no ar, em homologação, na Vercel | Gestão de Contratos DETIN |
| 30/11/2026 | Padrão Mínimo refeito sobre o modelo aprovado de painéis da SEDUC, com o nome "Padrão Mínimo dos Ambientes Escolares" | Padrão Mínimo dos Ambientes Escolares |
| 11/12/2026 | Fechamento da migração de todas as telas de Contratos para o desenho do protótipo, publicado na homologação | Gestão de Contratos DETIN |
| 16/12/2026 | Última atualização visível nos painéis do Pacto, das Adolescências e do Plano de Gestão 2026 | BIs 2.23, 2.24 e 2.25 |

### 3.2 Projetos externos

| Data | Produto | Atividade |
| --- | --- | --- |
| 01/06/2023 | Visita à Escola Municipal Sílvio Romero no trabalho de campo do mapeamento de rotas fluviais (data da foto) | Mapeamento de rotas fluviais para a SEMED |
| 2024 | Quatro mapas da bacia do São Raimundo: hierarquia dos canais, uso do solo em 2011 e em 2021 e uso do solo nas APPs | Diagnóstico e gestão da bacia do São Raimundo |
| 21 a 24/10/2024 | Trabalho de campo na comunidade Centenário: coleta de coordenadas e croqui manual. As fotos de campo são de 22 e 23/10/2024 | Diagnóstico socioambiental da comunidade Centenário |
| 2024 | Mapas de localização e de organização da comunidade Centenário, feitos no QGIS com as coordenadas do campo | Diagnóstico socioambiental da comunidade Centenário |
| 11/12/2024 | Acesso aos dados do SIGMINE; os três mapas da monografia são datados de 2024 | Monografia: mineração de ouro em Humaitá |
| 28/12/2024 | Artigo sobre a comunidade Centenário recebido pela *Revista Verde Grande* | Diagnóstico socioambiental da comunidade Centenário |
| 2025 | Prancha do mapa de localização com evidência de APP (ano inferido do número da ART) | Mapa de localização com evidência de APP — Dom Pedro I |
| 16/02/2026 | Artigo sobre a comunidade Centenário aceito para publicação | Diagnóstico socioambiental da comunidade Centenário |
| 31/08/2026 | Artigo sobre a comunidade Centenário publicado (v. 8, n. 2) | Diagnóstico socioambiental da comunidade Centenário |

---

# Parte I — Projetos internos da SEDUC

Vinte e quatro atividades feitas na SEDUC-AM, na GETAG/DETIN, de 2023 a 2026: os 13 itens do Relatório GETAG 2025 (seções 4 a 6), oito trabalhos de cartografia e geoprocessamento que não constam no relatório (seção 7) e três migrações para a web, de 2026, ainda em desenvolvimento (seção 8).

## 4. Sistemas

Três dos quinze sistemas entregues pela GETAG em 2025 tiveram a minha participação, em papéis diferentes: dados geoespaciais, operação contínua e produção de conteúdo.

### 4.1 Mapa Digital de Escolas SEDUC — item 1.10

**Categoria:** Sistemas · **Período:** 2025 · **Atuação:** Participação · **Item do relatório:** 1.10

**Tipo:** `Geoprocessamento` `Banco de dados` · **Aplicativos:** `GeoServer` `QGIS` · **Linguagens:** —

**O projeto.** Aplicação web integrada ao site oficial da SEDUC que mostra, em mapa interativo, todas as escolas estaduais sob gestão da Secretaria. É uma ferramenta de consulta pública: qualquer cidadão pode navegar pelas regiões do estado, buscar escolas por nome, município ou distrito e filtrar por nível de ensino (fundamental, médio) e modalidade (EJA, escolas indígenas). Ao clicar numa escola, a aplicação mostra o nome completo e o código SIGEAM. Funciona em celular, tablet e computador, e os dados vêm sincronizados com o banco de informações da SEDUC.

**Minha atuação.** Participei na frente de dados geoespaciais: a localização das escolas que o mapa público exibe vem da base que ajudei a georreferenciar e manter (veja as atividades 14, 15 e 6).

**Entregas e evidências**

- Dados geoespaciais das escolas usados pelo mapa público.
- Ainda não há imagem nesta pasta.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/mapa-digital-de-escolas-seduc.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Mapa Digital de Escolas SEDUC",
  categoria: "sistemas",
  periodo: "2025",
  atuacao: "participacao",
  papel: "Contribuí com a organização dos dados geoespaciais das escolas que alimentam o mapa público da rede estadual.",
  descricao:
    "O Mapa Digital de Escolas é uma aplicação web integrada ao site oficial da SEDUC que mostra, em mapa interativo, todas as escolas estaduais do Amazonas. A consulta pública permite buscar por nome da escola, município ou distrito e filtrar por nível de ensino e modalidade, como EJA e educação indígena. Minha participação foi na frente de dados geoespaciais, que garante a localização correta das unidades exibidas no mapa.",
  itemRelatorio: "1.10",
  imagens: [],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 4.2 SISPAGE — Painéis de Gestão — item 1.12

**Categoria:** Sistemas · **Período:** em andamento · **Atuação:** Manutenção · **Item do relatório:** 1.12

**Tipo:** `Gestão de sistemas` `Business Intelligence` · **Aplicativos:** `SISPAGE` `Power BI` · **Linguagens:** —

**O projeto.** O SISPAGE centraliza o cadastro dos painéis de BI da SEDUC-AM e o controle de acesso aos dashboards institucionais. Cada painel é registrado com descrição, link de acesso e responsáveis, e organizado por área ou departamento. Um módulo próprio libera ou restringe o acesso de cada usuário, com permissões de visualização, edição ou administração. O login usa o e-mail institucional e o sistema registra auditoria e rastreamento dos acessos.

**Minha atuação.** Sou o gerenciador e alimentador do sistema, numa atividade que segue em andamento: cadastro dos painéis de BI, organização por área e gestão dos acessos dos usuários.

**Entregas e evidências**

- Cadastro e organização dos painéis de BI por área.
- Liberação, ajuste e revisão das permissões de acesso.
- Para 2026, o relatório projeta a versão 3 do SISPAGE (item 3.5), com autocadastro dos servidores e solicitação de acesso a outros painéis mediante aprovação. A minha participação nessa versão não está registrada.
- Ainda não há imagem nesta pasta.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/sispage-paineis-de-gestao.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "SISPAGE — Painéis de Gestão",
  categoria: "sistemas",
  periodo: "em andamento",
  atuacao: "manutencao",
  papel: "Gerencio e alimento o SISPAGE: cadastro dos painéis de BI, organização por área e gestão dos acessos dos usuários.",
  descricao:
    "O SISPAGE centraliza o cadastro dos painéis de Business Intelligence da SEDUC-AM e o controle de acesso aos dashboards institucionais. Cada painel é registrado com descrição, link de acesso e responsáveis, organizado por área ou departamento e liberado a usuários específicos com permissões de visualização, edição ou administração. Atuo de forma contínua como gerenciador e alimentador do sistema, mantendo cadastros e permissões atualizados.",
  itemRelatorio: "1.12",
  imagens: [],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 4.3 Portal GEO — item 1.14

**Categoria:** Sistemas · **Período:** 2025 · **Atuação:** Participação · **Item do relatório:** 1.14

**Tipo:** `Geoprocessamento` `Cartografia` `Testes de sistema` · **Aplicativos:** `QGIS` `GeoServer` · **Linguagens:** —

**O projeto.** Plataforma pensada para centralizar e disponibilizar informações geoespaciais e dados estruturais da rede estadual de educação. A demanda incluiu o mockup do portal e a organização e padronização documental das características físicas das escolas: plantas de localização, coordenadas geográficas e dados de infraestrutura.

**Minha atuação.** Participação com ressalva: **não desenvolvi o sistema**. Atuei nos testes e produzi o conteúdo que o portal disponibiliza: plantas, coordenadas e dados estruturais das unidades escolares. Esse conteúdo vem do georreferenciamento e das plantas feitas escola por escola (atividades 14 e 17) e da produção cartográfica de 2025 (atividade 7).

**Entregas e evidências**

- Testes do portal.
- Plantas, coordenadas e dados estruturais das escolas. As plantas da atividade 17 mostram o padrão desse conteúdo.
- Ainda não há imagem nesta pasta.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/portal-geo.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Portal GEO",
  categoria: "sistemas",
  periodo: "2025",
  atuacao: "participacao",
  papel: "Participei dos testes do portal e produzi o conteúdo que ele disponibiliza: plantas, coordenadas e dados estruturais das unidades escolares.",
  descricao:
    "O Portal GEO foi concebido para centralizar e disponibilizar informações geoespaciais e dados estruturais da rede estadual de educação. A demanda incluiu o mockup da plataforma e a padronização documental das características físicas das escolas, como plantas de localização, coordenadas geográficas e dados de infraestrutura. Produzi esse conteúdo, levantado escola por escola, e participei dos testes da plataforma.",
  itemRelatorio: "1.14",
  imagens: [],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

---

## 5. Geoprocessamento 2025

Como integrante da equipe de geoprocessamento, participei das cinco frentes de geoprocessamento do relatório; numa delas, a Produção Cartográfica, fui o executor.

### 5.1 Mapeamento das CDE's e CRE's — item 2.10

**Categoria:** Geoprocessamento · **Período:** 2025 · **Atuação:** Participação · **Item do relatório:** 2.10

**Tipo:** `Geoprocessamento` `Cartografia` `Coleta de dados` · **Aplicativos:** `KoBo Toolbox` `QGIS` · **Linguagens:** —

**O projeto.** Identificar e registrar com precisão a localização das Coordenadorias Distritais (CDEs) e Regionais (CREs) de Educação, para dar continuidade aos fluxos de demandas da Secretaria. Cada coordenadoria foi identificada e mapeada, separando as da capital das que ficam nos municípios. A coleta foi feita por questionário na plataforma **KoBo Toolbox**, com informações geográficas e descritivas. O resultado esperado era registrar as coordenadas exatas, identificar os representantes de cada unidade e consolidar tudo num mapa digital interativo.

**Minha atuação.** Participei do mapeamento, da coleta via KoBo Toolbox e da consolidação das coordenadas em mapa digital.

**Entregas e evidências**

- Coordenadas das coordenadorias da capital e do interior.
- Mapa "Total de escolas e alunos matriculados por coordenadorias regionais" (02/04/2025).
- As sedes das CDEs de Manaus aparecem também no mapa da atividade 18.

**Imagem**

![Mapa do Amazonas dividido em dez calhas administrativas, com o total de escolas e de alunos matriculados em cada uma](../public/atividades/mapeamento-cdes-e-cres/mapa-escolas-alunos-coordenadorias-regionais.webp)

*Total de escolas e alunos matriculados por coordenadorias regionais. Escala 1:5.000.000, SIRGAS 2000; mapa de 02/04/2025, dados processados em 01/02/2025.*

O mapa divide o Amazonas em dez calhas administrativas e informa, em cada uma, os alunos matriculados e o total de escolas:

| Calha | Alunos matriculados | Escolas |
| --- | ---: | ---: |
| Manaus (capital) | 189.931 | 242 |
| Entorno | 42.170 | 86 |
| Madeira | 27.192 | 53 |
| Baixo Amazonas | 24.694 | 48 |
| Alto Solimões | 22.883 | 49 |
| Purús | 15.395 | 27 |
| Juruá | 15.334 | 32 |
| Solimões Entorno | 15.134 | 21 |
| Médio Solimões | 14.387 | 30 |
| Rio Negro Entorno | 10.341 | 27 |
| **Soma (calculada a partir do mapa)** | **377.461** | **615** |

A soma dá exatamente **615 escolas**, o mesmo universo do item 2.15 do relatório (veja a seção 10).

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/mapeamento-cdes-e-cres.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Mapeamento das CDE's e CRE's",
  categoria: "geoprocessamento",
  periodo: "2025",
  atuacao: "participacao",
  papel: "Participei do mapeamento das Coordenadorias Distritais e Regionais de Educação, com coleta via KoBo Toolbox e consolidação das coordenadas em mapa digital.",
  descricao:
    "O projeto identificou e registrou a localização das Coordenadorias Distritais e Regionais de Educação, diferenciando as da capital das distribuídas nos municípios do interior. A coleta foi feita por questionário na plataforma KoBo Toolbox, com informações geográficas e descritivas de cada coordenadoria e de seus representantes. As coordenadas foram consolidadas em mapa digital para consulta e apoio à tomada de decisão, e a base também deu origem ao mapa de escolas e alunos matriculados por coordenadoria regional.",
  itemRelatorio: "2.10",
  imagens: [
    {
      src: "/atividades/mapeamento-cdes-e-cres/mapa-escolas-alunos-coordenadorias-regionais.webp",
      alt: "Mapa do Amazonas dividido em dez calhas administrativas coloridas, com o número de alunos matriculados e o total de escolas de cada uma.",
      legenda: "Total de escolas e alunos matriculados por coordenadorias regionais (abril de 2025).",
      width: 1600,
      height: 1131,
    },
  ],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 5.2 Escolas em Risco Ambiental — item 2.11

**Categoria:** Geoprocessamento · **Período:** 2025 · **Atuação:** Participação · **Item do relatório:** 2.11

**Tipo:** `Geoprocessamento` `Análise ambiental` · **Aplicativos:** `QGIS` · **Linguagens:** —

**O projeto.** Identificar os loteamentos das escolas estaduais situados em áreas suscetíveis a riscos: inundações, erosões e deslizamentos de terra. Os objetivos são identificar as escolas em áreas de risco, classificar a tipologia desses riscos, sistematizar as informações geoambientais dos territórios afetados, mapear as escolas nesses locais e consolidar tudo num relatório para a Secretaria. A metodologia usa dados secundários da **CPRM** e o mapeamento de áreas de risco da **Defesa Civil do Amazonas**, além de planilhas com informações geográficas e ambientais das escolas e das áreas mapeadas. A finalidade é prevenir desastres, proteger a comunidade escolar e direcionar recursos às regiões mais vulneráveis.

**Minha atuação.** Participei da identificação das escolas em áreas de risco, cruzando os dados da CPRM e da Defesa Civil com a base de escolas.

**Entregas e evidências**

- Cruzamento da base de escolas com as áreas de risco.
- Ainda não há imagem nesta pasta.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/escolas-em-risco-ambiental.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Escolas em Risco Ambiental",
  categoria: "geoprocessamento",
  periodo: "2025",
  atuacao: "participacao",
  papel: "Cruzei a base de escolas com os dados de risco da CPRM e da Defesa Civil do Amazonas para identificar as unidades em áreas suscetíveis.",
  descricao:
    "O projeto identifica os loteamentos de escolas estaduais situados em áreas suscetíveis a inundações, erosões e deslizamentos de terra. A metodologia usa dados secundários da CPRM e o mapeamento de áreas de risco da Defesa Civil do Amazonas, organizados em planilhas com informações geográficas e ambientais das escolas. O resultado classifica a tipologia dos riscos e consolida as informações em relatório para a Secretaria, apoiando a prevenção de desastres e o direcionamento de recursos.",
  itemRelatorio: "2.11",
  imagens: [],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 5.3 Atualização de Dados no Servidor — GeoServer — item 2.12

**Categoria:** Geoprocessamento · **Período:** 2025 · **Atuação:** Participação · **Item do relatório:** 2.12

**Tipo:** `Banco de dados` `Engenharia de dados` `Geoprocessamento` · **Aplicativos:** `GeoServer` `PostgreSQL` `PostGIS` · **Linguagens:** `SQL`

**O projeto.** Atualizar o banco de dados do servidor geográfico com informações estratégicas, estatísticas, geográficas, territoriais e de infraestrutura das escolas da rede estadual. O escopo abrange o quantitativo de escolas, as estruturas e dimensões políticas da rede, a identificação de comunidades do interior e de escolas indígenas, os limites municipais e administrativos e as características físicas das escolas: dimensões do loteamento, estacionamentos, áreas livres e piscinas. Também inclui a gestão da base de escolas, com a inclusão de novas coordenadas e o tratamento das localizações inativas.

**Minha atuação.** Participei da atualização da base institucional: inclusão de novas coordenadas, gestão de localizações inativas e incorporação de dados estatísticos, territoriais e de infraestrutura das escolas.

**Entregas e evidências**

- Base de escolas atualizada no GeoServer.
- Essa base é a fonte dos produtos cartográficos de 2025 (atividade 7) e foi construída a partir do GeoServer criado entre 2023 e 2025 (atividade 16).
- Ainda não há imagem nesta pasta.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/atualizacao-de-dados-no-servidor-geoserver.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Atualização de Dados no Servidor — GeoServer",
  categoria: "geoprocessamento",
  periodo: "2025",
  atuacao: "participacao",
  papel: "Participei da atualização da base institucional no GeoServer: novas coordenadas, gestão de localizações inativas e dados estatísticos, territoriais e de infraestrutura das escolas.",
  descricao:
    "A atualização incorporou ao servidor geográfico informações estatísticas, territoriais e de infraestrutura das escolas da rede estadual. O escopo inclui o quantitativo de escolas, a identificação de comunidades do interior e de escolas indígenas, limites municipais e administrativos e características físicas das unidades, como dimensões do loteamento, estacionamentos, áreas livres e piscinas. A gestão da base também envolve incluir novas coordenadas e tratar localizações inativas, mantendo o sistema fiel à realidade da rede.",
  itemRelatorio: "2.12",
  imagens: [],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 5.4 Produção Cartográfica — item 2.13

**Categoria:** Geoprocessamento · **Período:** 2025 · **Atuação:** Execução · **Item do relatório:** 2.13

**Tipo:** `Cartografia` `Geoprocessamento` · **Aplicativos:** `QGIS` `GeoServer` · **Linguagens:** —

**O projeto.** Elaborar mapas técnicos e temáticos, plantas topográficas e plantas de situação e localização das escolas. O escopo é espacializar com rigor os dados administrativos e gerenciais da SEDUC, consumidos do banco de dados geográfico institucional (GeoServer), usando técnicas de cartografia e Sistemas de Informação Geográfica (SIG). O resultado dá embasamento técnico ao planejamento territorial, aos projetos de infraestrutura e às demandas processuais da Secretaria.

**Minha atuação.** Execução da frente: mapas técnicos e temáticos, plantas topográficas e plantas de situação e localização das escolas, a partir do banco geográfico institucional.

**Entregas e evidências.** Vários produtos de 2025 registrados em outras atividades pertencem a esta frente:

- Plantas de localização das escolas, com dados vetoriais de 20/05/2025 (atividade 17).
- Mapas das Coordenadorias Distritais de Manaus, de abril e outubro de 2025 (atividades 18 e 19).
- Mapa de escolas e alunos por coordenadoria regional, de abril de 2025 (atividade 4).
- Mapa das escolas indígenas, de novembro de 2025 (atividade 20).
- Esta pasta ainda não tem imagem própria. Sugestão na seção 10.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/producao-cartografica.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Produção Cartográfica",
  categoria: "geoprocessamento",
  periodo: "2025",
  atuacao: "execucao",
  papel: "Executei a produção cartográfica: mapas técnicos e temáticos, plantas topográficas e plantas de situação e localização das unidades escolares.",
  descricao:
    "A frente traduz dados administrativos e gerenciais da SEDUC em representações espaciais, a partir do banco de dados geográfico institucional (GeoServer). Os produtos incluem mapas técnicos e temáticos, plantas topográficas e plantas de situação e localização das escolas, elaborados com técnicas de cartografia e Sistemas de Informação Geográfica. O material dá embasamento técnico ao planejamento territorial, a projetos de infraestrutura e ao atendimento das demandas processuais da Secretaria.",
  itemRelatorio: "2.13",
  imagens: [],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 5.5 Estudos Espaciais — item 2.14

**Categoria:** Geoprocessamento · **Período:** 2025 · **Atuação:** Participação · **Item do relatório:** 2.14

**Tipo:** `Geoprocessamento` `Sensoriamento remoto` `Análise ambiental` · **Aplicativos:** `QGIS` `GeoServer` · **Linguagens:** —

**O projeto.** Analisar a cobertura vegetal e as áreas verdes de três escolas da rede estadual, no âmbito do planejamento ambiental. O levantamento detalhado da vegetação foi validado, comparado e integrado ao banco de dados geoespacial (GeoServer). O estudo caracteriza o passivo ambiental, identifica espaços com potencial de limpeza ou proteção e subsidia o uso do solo e as melhorias de infraestrutura das escolas sob a ótica da sustentabilidade.

**Minha atuação.** Participei, com a equipe, da análise de cobertura vegetal e áreas verdes das três escolas, com validação e integração dos registros ao GeoServer.

**Entregas e evidências**

- Levantamento da vegetação das três escolas integrado ao GeoServer.
- Ainda não há imagem nesta pasta.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/estudos-espaciais.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Estudos Espaciais",
  categoria: "geoprocessamento",
  periodo: "2025",
  atuacao: "participacao",
  papel: "Participei, com a equipe, da análise de cobertura vegetal e áreas verdes de três unidades escolares, validando e integrando os registros ao GeoServer.",
  descricao:
    "O estudo levantou em detalhe a vegetação e as áreas verdes de três escolas da rede estadual. Os registros foram validados, comparados e integrados ao banco de dados geoespacial (GeoServer). O resultado caracteriza o passivo ambiental, aponta espaços com potencial de limpeza ou proteção e subsidia o uso do solo e as melhorias de infraestrutura das escolas sob a ótica da sustentabilidade.",
  itemRelatorio: "2.14",
  imagens: [],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

---

## 6. Business Intelligence 2025

Cinco painéis do relatório tiveram a minha atuação: **três de autoria**, um em atualização contínua e um com apoio no tratamento dos dados. Os três painéis de autoria e o de Avaliação Contínua seguem o mesmo padrão visual: cabeçalho com a marca da SEDUC, filtros no topo ou na lateral, indicadores em cartões, gráficos e tabela, e rodapé com a fonte de dados, a data da última atualização e as marcas DETIN/GETAG.

Os painéis desta seção estão no Power BI e **continuam em uso**. Três deles (Avaliação Contínua, Pacto de Recomposição e Programa das Adolescências) estão sendo migrados para a web. As versões web, ainda em desenvolvimento, estão na seção 8.

### 6.1 BI Dados Educacionais — item 2.17

**Categoria:** BI · **Período:** 2025 · **Atuação:** Apoio · **Item do relatório:** 2.17

**Tipo:** `Business Intelligence` `Engenharia de dados` · **Aplicativos:** `Power BI` · **Linguagens:** `DAX` `Power Query (M)` `Python` `SQL`

**O projeto.** Painel para acompanhar os principais indicadores da educação, com o quantitativo de alunos e as escolas da capital e do interior. Reúne o IDEB das escolas, dados de localização, identificação dos gestores e filtros para explorar as informações de forma dinâmica.

**Minha atuação.** Apoio no processamento dos dados que alimentam o painel, com Power Query, DAX, Python e SQL.

**Imagem**

![Tela do painel Dados Educacionais com cartões de escolas e alunos e um mapa de satélite do Amazonas com as escolas coloridas por calha](../public/atividades/bi-dados-educacionais/painel-dados-educacionais.webp)

*Visão geral do painel Dados Educacionais da rede estadual.*

O que a captura mostra:

- Uma aplicação web, em tema escuro, com os menus **Painel** e **Gestão de usuários**. No canto superior aparece o meu usuário, "Marcio Victor Neves Lobato — Gestor de contas".
- Busca por escola, código SIGEAM ou INEP, e botão de filtros.
- Cartões: **602 escolas** na rede estadual (sede e anexos), 240 na capital (40%) e 362 no interior (60%); **359.122 alunos** matriculados, média de 597 por escola, sendo 171.775 na capital e 187.347 no interior.
- Mapa de satélite (Leaflet, imagens Esri) com os limites municipais e as escolas coloridas por calha: Alto Solimões, Baixo Amazonas, Baixo Solimões, Entorno, Juruá, Madeira, Manaus, Médio Solimões, Purus e Rio Negro. Há seletores de camada (mapa ou satélite) e de agrupamento por território ou calha.

> A captura mostra uma versão web com gestão de usuários, em que apareço como gestor de contas. Se essa versão teve atuação minha além do processamento dos dados, vale rever a atuação e o período (veja a seção 10).

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/bi-dados-educacionais.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "BI Dados Educacionais",
  categoria: "bi",
  periodo: "2025",
  atuacao: "apoio",
  papel: "Apoiei o processamento dos dados educacionais que alimentam o painel.",
  descricao:
    "O BI Dados Educacionais acompanha os principais indicadores da educação, com o quantitativo de alunos e as escolas da capital e do interior. O painel reúne o IDEB das unidades escolares, dados de localização e identificação dos gestores, com filtros para explorar as informações de forma dinâmica. Minha contribuição foi no processamento dos dados que alimentam essas consultas.",
  itemRelatorio: "2.17",
  imagens: [
    {
      src: "/atividades/bi-dados-educacionais/painel-dados-educacionais.webp",
      alt: "Tela do painel Dados Educacionais com cartões de total de escolas e de alunos, divididos entre capital e interior, e um mapa de satélite do Amazonas com as escolas coloridas por calha.",
      legenda: "Visão geral: 602 escolas e 359.122 alunos, com mapa por território e calha.",
      width: 1600,
      height: 786,
    },
  ],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 6.2 BI Acompanhamento de Avaliação Contínua — item 2.20

**Categoria:** BI · **Período:** em andamento · **Atuação:** Manutenção · **Item do relatório:** 2.20 · **Setor solicitante:** DEGESC/NIG

**Tipo:** `Business Intelligence` `Desenvolvimento web` · **Aplicativos:** `Power BI` · **Linguagens:** `DAX`

**O projeto.** Painel que mostra os níveis de participação nas avaliações por ciclo, ano e componente curricular, apoiando análises e decisões no acompanhamento das ações do Pacto pela Recomposição das Aprendizagens.

**Minha atuação.** Atualização do painel, em andamento.

**Migração para a web.** Como parte da manutenção, estou levando este painel do Power BI para a web, para a mesma central de painéis da Recomposição e da Escola das Adolescências (seção 8.1). Por enquanto, a central abre o painel do Power BI em nova aba, como "painel externo". **O painel do Power BI continua sendo o oficial, em uso.**

**Imagem**

![Painel Monitoramento da Participação Escolar com filtros na lateral, cartões de escolas e alunos avaliados, gráficos por ano e por coordenadoria e tabela de escolas](../public/atividades/bi-acompanhamento-avaliacao-continua/painel-avaliacao-continua.webp)

*Monitoramento da Participação Escolar — Avaliações Contínuas, ciclos I, II e III.*

O que a captura mostra:

- Título "Monitoramento da Participação Escolar", com a marca do Pacto Nacional pela Recomposição das Aprendizagens (Avaliações Contínuas, ciclos I, II e III).
- Filtros na lateral: ano (2025 e 2026), ciclo (I, II, III), código da escola, CDE/CRE, ensino, jurisdição, tipo de escola, escola, município e zona.
- Cartões: **308 escolas avaliadas**, **352.429 alunos**, **280.332 avaliados** e **80% de participação geral**.
- Gráfico de participação por ano (6º ao 9º), comparando o total de alunos e o total de avaliados.
- Participação por CDE/CRE em cada ciclo (CDE 01 a 07 e Regional).
- Tabela por escola, com município, coordenadoria, componentes avaliados (Ciências da Natureza, Língua Portuguesa — leitura e escrita — e Matemática), total de alunos, avaliados, data de aplicação e selo de participação.
- Legenda: ≥ 90% excelente; 80% a 90% boa; 70% a 80% razoável; < 70% crítica.
- Rodapé: fonte de dados SEAP/NGC; última atualização em 18/09/2026.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/bi-acompanhamento-avaliacao-continua.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "BI Acompanhamento de Avaliação Contínua",
  categoria: "bi",
  periodo: "em andamento",
  atuacao: "manutencao",
  papel: "Atualizo o painel de acompanhamento da Avaliação Contínua, solicitado pela DEGESC/NIG, e estou migrando-o do Power BI para a web.",
  descricao:
    "O painel monitora a participação das escolas nas Avaliações Contínuas do Pacto Nacional pela Recomposição das Aprendizagens, nos ciclos I, II e III. Permite identificar níveis de participação por ciclo, ano, componente curricular, coordenadoria e escola, com classificação de excelente a crítica. As informações apoiam as análises e a tomada de decisão no acompanhamento das ações do Pacto.",
  itemRelatorio: "2.20",
  setorSolicitante: "DEGESC/NIG",
  imagens: [
    {
      src: "/atividades/bi-acompanhamento-avaliacao-continua/painel-avaliacao-continua.webp",
      alt: "Painel Monitoramento da Participação Escolar com filtros na lateral, cartões de escolas avaliadas, alunos e participação geral, gráficos por ano e por coordenadoria e tabela de participação por escola.",
      legenda: "Participação nas Avaliações Contínuas por ano, coordenadoria e escola.",
      width: 1600,
      height: 913,
    },
  ],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 6.3 BI Plano de Gestão Escolar + R3G — item 2.23

**Categoria:** BI · **Período:** 2025 · **Atuação:** Autoria · **Item do relatório:** 2.23

**Tipo:** `Business Intelligence` · **Aplicativos:** `Power BI` · **Linguagens:** `DAX` `Power Query (M)`

**O projeto.** Painel que atende ao Núcleo de Inteligência e Gestão (NIG) com uma visão integrada do andamento das ações da SEDUC, por meio de quantitativos e status atualizados. A base de dados é alimentada pelo núcleo e por seus assessores, e o painel permite acompanhar o encaminhamento operacional, os estágios de execução e os cronogramas de entrega por tipo de plano. Gráficos e indicadores ajudam os gestores a avaliar a eficácia das ações e o cumprimento dos prazos.

**Minha atuação.** Autoria do painel.

**Imagem**

![Painel Monitoramento do Plano de Gestão Escolar 2026 com cartões de ações por status, gráficos por gestão, coordenadoria, bimestre e tipo de plano e tabela por escola](../public/atividades/bi-plano-de-gestao-escolar-r3g/painel-plano-gestao-escolar.webp)

*Monitoramento do Plano de Gestão Escolar 2026 — visão geral.*

O que a captura mostra:

- Título "Monitoramento do Plano de Gestão Escolar 2026", com abas **Visão geral** e **Visão detalhada**.
- Filtros: SIGEAM, escola, município, coordenadoria, tipo de plano, indicador e status.
- Cartões: **185.710 ações** (77.489 na capital e 108.221 no interior); **178.313 concluídas (96,02%)**; 31 a iniciar; 8 em andamento; **792 atrasadas (0,43%)**, sendo 578 que não começaram e 214 em andamento.
- Gráficos: status por gestão (capital e interior); total e porcentagem por status; ações por coordenadoria (CRE com 108.221; CDE 03 com 19.206, entre outras); ações por bimestre (1º: 40.698; 2º: 40.212; 3º: 38.457; 4º: 30.635; sem bimestre: 35.708); ações por tipo de plano (pedagógico 50,13%, administrativo 37,42% e o terceiro tipo 12,45%).
- Tabela por escola e município, com total de ações, concluídas, a iniciar, em andamento e atrasadas.
- Rodapé: fonte de dados NIG; última atualização em 16/12/2026.

> A captura é da edição **2026** do painel. Se o painel continua sendo atualizado, o período pode passar de "2025" para "2025–2026" ou "em andamento" (veja a seção 10).

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/bi-plano-de-gestao-escolar-r3g.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "BI Plano de Gestão Escolar + R3G",
  categoria: "bi",
  periodo: "2025",
  atuacao: "autoria",
  papel: "Criei o painel que acompanha as ações dos planos de gestão escolar, atendendo ao Núcleo de Inteligência e Gestão.",
  descricao:
    "O painel oferece uma visão integrada do andamento das ações da SEDUC, com quantitativos e status atualizados a partir de uma base alimentada pelo Núcleo de Inteligência e Gestão e seus assessores. Permite monitorar o encaminhamento operacional, os estágios de execução e os cronogramas de entrega por tipo de plano, como administrativo e pedagógico. Gráficos e indicadores mostram ações concluídas, a iniciar, em andamento e atrasadas por gestão, coordenadoria, bimestre e escola, apoiando a avaliação da eficácia das ações e o cumprimento dos prazos.",
  itemRelatorio: "2.23",
  imagens: [
    {
      src: "/atividades/bi-plano-de-gestao-escolar-r3g/painel-plano-gestao-escolar.webp",
      alt: "Painel Monitoramento do Plano de Gestão Escolar 2026 com cartões de total de ações, concluídas, a iniciar, em andamento e atrasadas, gráficos por gestão, coordenadoria, bimestre e tipo de plano e tabela por escola.",
      legenda: "Visão geral do Plano de Gestão Escolar 2026: 96% das ações concluídas.",
      width: 1600,
      height: 914,
    },
  ],
  destaque: true,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 6.4 BI Monitoramento Pacto de Recomposição — item 2.24

**Categoria:** BI · **Período:** 2025 · **Atuação:** Autoria · **Item do relatório:** 2.24

**Tipo:** `Business Intelligence` `Ciência de dados` · **Aplicativos:** `Power BI` `Google Forms` `Google Sheets` · **Linguagens:** `DAX` `Power Query (M)`

**O projeto.** Dashboard interativo para o monitoramento estratégico das ações do **Pacto Nacional pela Recomposição das Aprendizagens** voltadas ao Ensino Fundamental nas escolas das adolescências. Permite aos gestores acompanhar em detalhe os indicadores de desempenho e o status de execução de cada iniciativa nas escolas. Os dados são coletados por formulários digitais sob governança do Núcleo de Gestão Curricular (NGC) e depois processados, tratados e estruturados pela GETAG. O painel dá transparência e base analítica à execução do programa federal.

**Minha atuação.** Autoria do painel.

**Versão web.** Estou migrando o painel para a web (seção 8.1). A versão web está em desenvolvimento; **este painel do Power BI continua sendo o oficial, em uso.**

**Imagem**

![Painel de Monitoramento das Ações de Recomposição das Aprendizagens com cartões de status, gráfico de rosca, gráfico de radar por indicador, barras de progressão e tabela por indicador](../public/atividades/bi-monitoramento-pacto-recomposicao/painel-pacto-recomposicao.webp)

*Painel de Monitoramento das Ações de Recomposição das Aprendizagens.*

O que a captura mostra:

- Filtros: escola, coordenadoria, município, nível de ensino, indicador e status.
- **371 escolas responderam.** Status das ações: em início 275, em desenvolvimento 965, estruturado 1.412 e consolidado 687.
- Rosca com a porcentagem de cada status; radar com o status de cada indicador; quadro com a descrição de cada nível por indicador (rubrica).
- Progressão geral dos nove indicadores: Busca Ativa e Reinserção (80,86%), Avaliação e Mediações (70,62%), Escopo e Sequência (66,58%), Comunicação (64,69%), Saúde Psicossocial (64,42%), Formação (61,99%), Material Didático (56,87%), Currículo Repriorizado (52,29%) e Ampliação do Tempo e Agrupamentos (47,44%).
- Tabela de status por indicador e lista das escolas em cada status.
- Rodapé: fonte de dados NGC; última atualização em 16/12/2026.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/bi-monitoramento-pacto-recomposicao.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "BI Monitoramento Pacto de Recomposição",
  categoria: "bi",
  periodo: "2025",
  atuacao: "autoria",
  papel: "Criei o painel de monitoramento das ações do Pacto Nacional pela Recomposição das Aprendizagens no Ensino Fundamental.",
  descricao:
    "O painel acompanha as ações de recomposição das aprendizagens no Ensino Fundamental nas escolas das adolescências, por indicador e por unidade escolar. Mostra o status de cada ação (em início, em desenvolvimento, estruturado e consolidado) em nove indicadores, como busca ativa, avaliação e mediações, formação, currículo repriorizado e ampliação do tempo. Os dados vêm de formulários digitais sob governança do Núcleo de Gestão Curricular (NGC) e foram processados, tratados e estruturados pela GETAG.",
  itemRelatorio: "2.24",
  imagens: [
    {
      src: "/atividades/bi-monitoramento-pacto-recomposicao/painel-pacto-recomposicao.webp",
      alt: "Painel de Monitoramento das Ações de Recomposição das Aprendizagens com cartões de status das ações, gráfico de rosca, gráfico de radar por indicador, barras de progressão e tabela de status por indicador.",
      legenda: "Status das ações de recomposição em nove indicadores, com 371 escolas respondentes.",
      width: 1600,
      height: 912,
    },
  ],
  destaque: true,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 6.5 BI Monitoramento do Programa das Adolescências — item 2.25

**Categoria:** BI · **Período:** 2025 · **Atuação:** Autoria · **Item do relatório:** 2.25

**Tipo:** `Business Intelligence` `Ciência de dados` · **Aplicativos:** `Power BI` `Google Forms` `Google Sheets` · **Linguagens:** `DAX` `Power Query (M)`

**O projeto.** Dashboard interativo para consolidar e monitorar a situação dos **Clubes de Aprendizagem**, que compõem o Pacto Nacional pela Recomposição das Aprendizagens nas Escolas das Adolescências. Mostra os estágios e fatores de situação de cada escola por indicador e uma visão consolidada da rede estadual participante. Os dados vêm de um formulário digital estruturado e exigido pelo NGC, em que as escolas informaram as suas características; a GETAG recebeu, processou e estruturou os dados e criou as representações gráficas para leitura gerencial.

**Minha atuação.** Autoria do painel.

**Versão web.** Estou migrando o painel para a web (seção 8.1). A versão web está em desenvolvimento; **este painel do Power BI continua sendo o oficial, em uso.**

**Imagem**

![Painel Monitoramento das Escolas das Adolescências com cartões de indicadores, rosca de ações implementadas, barras por coordenadoria e município, barras empilhadas por nível e gráfico de dispersão](../public/atividades/bi-monitoramento-programa-adolescencias/painel-escolas-adolescencias.webp)

*Monitoramento das Escolas das Adolescências — visão geral.*

O que a captura mostra:

- Três visões: **Clubes**, **Pedagógico** e **Visão geral**.
- Filtros: código da escola, escola, coordenadoria, município e classe.
- Cartões: **332 escolas**; nível médio dos clubes 2,38; nível médio pedagógico 2,53; 93 escolas com progressão abaixo do nível e 239 acima.
- Ações por status: 272 implementadas (66,02%) e 140 não implementadas (33,98%).
- Barras por coordenadoria e por município, e panorama do nível médio das escolas.
- Barras empilhadas com os níveis 1 a 4 dos indicadores dos clubes (acompanhamento, avaliação de evolução, organização, planejamento institucional, PPP e currículo, regularidade) e dos indicadores pedagógicos (clima escolar, impactos nas aprendizagens, mediação pedagógica, participação e engajamento, produção pedagógica, recursos do PDDE, risco de descontinuidade, uso de evidências, utilização de materiais).
- Dispersão entre o nível médio dos clubes e o nível médio de cada escola.
- Rodapé: fonte de dados NGC; última atualização em 16/12/2026.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/bi-monitoramento-programa-adolescencias.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "BI Monitoramento do Programa das Adolescências",
  categoria: "bi",
  periodo: "2025",
  atuacao: "autoria",
  papel: "Criei o painel que consolida a situação dos Clubes de Aprendizagem das Escolas das Adolescências.",
  descricao:
    "O painel monitora os Clubes de Aprendizagem, que compõem o Pacto Nacional pela Recomposição das Aprendizagens, nas escolas estaduais participantes do programa. Apresenta os estágios e fatores de situação de cada escola por indicador, com níveis de 1 a 4 para os clubes e para as práticas pedagógicas, além da visão consolidada por coordenadoria, município e rede. Os dados vêm de formulário digital exigido pelo NGC e foram recebidos, processados e estruturados pela GETAG em representações gráficas para leitura gerencial.",
  itemRelatorio: "2.25",
  imagens: [
    {
      src: "/atividades/bi-monitoramento-programa-adolescencias/painel-escolas-adolescencias.webp",
      alt: "Painel Monitoramento das Escolas das Adolescências com cartões de total de escolas e níveis médios, rosca de ações implementadas, barras por coordenadoria e município, barras empilhadas por nível dos indicadores e gráfico de dispersão.",
      legenda: "Situação dos Clubes de Aprendizagem em 332 escolas, por indicador e coordenadoria.",
      width: 1600,
      height: 913,
    },
  ],
  destaque: true,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

---

## 7. Cartografia e geoprocessamento fora do relatório (2023 a 2026)

Oito entregas feitas entre 2023 e 2026 não constam no Relatório GETAG 2025. Elas sustentam boa parte do que o relatório registra, em especial o Portal GEO (1.14) e a base do GeoServer (2.12).

### 7.1 Georreferenciamento e plantas cartográficas de todas as escolas da SEDUC

**Categoria:** Cartografia · **Período:** 2023–2025 · **Atuação:** Execução · **Destaque**

**Tipo:** `Geoprocessamento` `Cartografia` `Sensoriamento remoto` · **Aplicativos:** `QGIS` `Google Earth Engine` `GeoServer` · **Linguagens:** —

**O trabalho.** Georreferenciamento e produção das plantas cartográficas de **todas as escolas da SEDUC**, escola por escola. É o projeto mais extenso do período, e as plantas resultantes alimentaram o Portal GEO.

**Minha atuação.** Execução, escola por escola.

**Entregas e evidências**

- Plantas de cada escola no padrão mostrado na atividade 17 (loteamento sobre imagem de satélite, vértices, coordenadas, área e perímetro).
- Coordenadas que compõem a base de escolas do GeoServer.
- Esta pasta ainda não tem imagem própria. Sugestão na seção 10.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/georreferenciamento-e-plantas-cartograficas-de-todas-as-escolas-da-seduc.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Georreferenciamento e plantas cartográficas de todas as escolas da SEDUC",
  categoria: "cartografia",
  periodo: "2023–2025",
  atuacao: "execucao",
  papel: "Georreferenciei as escolas da SEDUC, uma a uma, e produzi as plantas cartográficas que alimentaram o Portal GEO.",
  descricao:
    "O levantamento foi feito escola por escola entre 2023 e 2025 e é o projeto cartográfico mais extenso do período. Cada planta registra o loteamento da escola, os vértices com coordenadas, a área, o perímetro e os dados de identificação da unidade. As plantas resultantes alimentaram o Portal GEO e sustentam a base de escolas do GeoServer.",
  imagens: [],
  destaque: true,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 7.2 Mapeamento e georreferenciamento das escolas da capital e do interior

**Categoria:** Cartografia · **Período:** 2023–2025 · **Atuação:** Execução

**Tipo:** `Geoprocessamento` · **Aplicativos:** `Google Earth` `ArcGIS Pro` `PostgreSQL` `GeoServer` · **Linguagens:** —

**O trabalho.** Mapeamento e georreferenciamento das escolas estaduais em Manaus e nos municípios do interior.

**Minha atuação.** Execução do mapeamento e do georreferenciamento das escolas: localização conferida no Google Earth, coordenadas tratadas no ArcGIS Pro e base guardada no PostgreSQL e publicada no GeoServer.

**Entregas e evidências**

- Coordenadas das escolas da capital e do interior, que ampliaram a cobertura espacial da rede e compõem a base do GeoServer.
- Ainda não há imagem nesta pasta.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/mapeamento-georreferenciamento-escolas-capital-interior.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Mapeamento e georreferenciamento das escolas da capital e do interior",
  categoria: "cartografia",
  periodo: "2023–2025",
  atuacao: "execucao",
  papel: "Executei o mapeamento e o georreferenciamento das unidades escolares da capital e do interior.",
  descricao:
    "O trabalho identificou e georreferenciou as unidades escolares estaduais em Manaus e nos municípios do interior do Amazonas. As coordenadas ampliaram a cobertura espacial da rede estadual e sustentam a base de escolas do GeoServer.",
  imagens: [],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 7.3 Criação e gerenciamento do GeoServer da SEDUC

**Categoria:** Cartografia · **Período:** 2023–2025 · **Atuação:** Participação

**Tipo:** `Banco de dados` `Engenharia de dados` · **Aplicativos:** `GeoServer` `PostgreSQL` `PostGIS` · **Linguagens:** `SQL`

**O trabalho.** Criação e gerenciamento do servidor geográfico institucional da SEDUC, que reúne as camadas usadas nas análises e nos produtos cartográficos.

**Minha atuação.** Participei da criação e do gerenciamento do servidor, carregando dados internos e externos para análise de dados, produção de mapas e demais produtos.

**Entregas e evidências**

- Camadas institucionais e externas carregadas no GeoServer.
- É a mesma base que, em 2025, recebeu as atualizações do item 2.12 (atividade 6) e alimenta a produção cartográfica (atividade 7).
- Ainda não há imagem nesta pasta.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/criacao-e-gerenciamento-do-geoserver-seduc.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Criação e gerenciamento do GeoServer da SEDUC",
  categoria: "cartografia",
  periodo: "2023–2025",
  atuacao: "participacao",
  papel: "Participei da criação e do gerenciamento do GeoServer da SEDUC, carregando dados internos e externos para análise de dados, produção de mapas e demais produtos.",
  descricao:
    "O GeoServer é o servidor geográfico institucional que reúne as camadas usadas nas análises e nos produtos cartográficos da SEDUC. A atividade incluiu a criação do servidor e o carregamento de dados institucionais e externos para consulta, análise e produção de mapas. A base estruturada nesse período é a mesma que recebeu, em 2025, a atualização de dados registrada no Relatório GETAG.",
  imagens: [],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 7.4 Plantas de localização das escolas

**Categoria:** Cartografia · **Período:** 2023–2025 · **Atuação:** Execução

**Tipo:** `Cartografia` `Geoprocessamento` `Sensoriamento remoto` · **Aplicativos:** `QGIS` · **Linguagens:** —

**O trabalho.** Plantas de localização das escolas estaduais, no padrão usado pelo Portal GEO.

**Minha atuação.** Execução das plantas de localização das escolas.

**Como é cada planta.** Todas seguem o mesmo modelo:

- **Mapa principal** (escala 1:500): loteamento da escola em amarelo sobre imagem de satélite (© Google), vértices numerados, logradouros em verde e o ponto da escola.
- **Tabela de vértices** com coordenadas UTM (X e Y), azimute e distância em metros entre vértices.
- **Quadro técnico:** SRC EPSG:31980 (SIRGAS 2000 / UTM zona 20S), elipsoide EPSG:7019, centro e limites em graus.
- **Planta de localização** (escala 1:5.000) com o bairro.
- **Ficha da escola:** nome, código SIGEAM, matrícula, endereço, CDE, município, CEP, área edificada, área não edificada, área total e perímetro.
- Marcas da SEDUC, DETIN e GETAG, equipe de geoprocessamento, campo para responsável técnico e QR Code.
- Rodapé: "Dados vetoriais processados via sensoriamento remoto: 20/05/2025".

**As quatro plantas desta pasta**

| Arquivo | Escola | SIGEAM | Bairro / CDE | Área total | Perímetro | Área edificada | Área não edificada |
| --- | --- | ---: | --- | ---: | ---: | ---: | ---: |
| 04 | EE Itacyara Nogueira Pinho | 4 | Planalto / CDE 04 | 2.991,86 m² | 323,38 m | 1.388,03 m² | 1.861,46 m² |
| 05 | EE Maria da Luz Calderaro | 5 | Redenção / CDE 03 | 5.010,90 m² | 283,61 m | 3.300,83 m² | 1.706,64 m² |
| 06 | EETI Maria Rodrigues Tapajós | 6 | Redenção / CDE 03 | 5.401,21 m² | 318,33 m | 3.248,71 m² | 1.406,94 m² |
| 07 | EE Olga Falcone | 7 | Da Paz / CDE 03 | 2.237,81 m² | 192,13 m | 1.900,63 m² | 145,42 m² |

**Imagens**

![Planta de localização da EE Itacyara Nogueira Pinho, com o loteamento triangular em amarelo sobre imagem de satélite e o quadro de informações à direita](../public/atividades/plantas-de-localizacao-das-escolas/planta-ee-itacyara-nogueira-pinho.webp)

*EE Itacyara Nogueira Pinho — Planalto, CDE 04, Manaus: lote de 2.991,86 m² com 19 vértices.*

![Planta de localização da EE Maria da Luz Calderaro, com o loteamento retangular em amarelo sobre imagem de satélite e o quadro de informações à direita](../public/atividades/plantas-de-localizacao-das-escolas/planta-ee-maria-da-luz-calderaro.webp)

*EE Maria da Luz Calderaro — Redenção, CDE 03, Manaus: lote de 5.010,90 m² com 11 vértices.*

![Planta de localização da EETI Maria Rodrigues Tapajós, com o loteamento triangular em amarelo sobre imagem de satélite e o quadro de informações à direita](../public/atividades/plantas-de-localizacao-das-escolas/planta-eeti-maria-rodrigues-tapajos.webp)

*EETI Maria Rodrigues Tapajós — Redenção, CDE 03, Manaus: lote de 5.401,21 m² com 8 vértices.*

![Planta de localização da EE Olga Falcone, com o loteamento retangular em amarelo sobre imagem de satélite e o quadro de informações à direita](../public/atividades/plantas-de-localizacao-das-escolas/planta-ee-olga-falcone.webp)

*EE Olga Falcone — Da Paz, CDE 03, Manaus: lote de 2.237,81 m² com 10 vértices.*

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/plantas-de-localizacao-das-escolas.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Plantas de localização das escolas",
  categoria: "cartografia",
  periodo: "2023–2025",
  atuacao: "execucao",
  papel: "Produzi plantas de localização das unidades escolares da rede estadual.",
  descricao:
    "Cada planta apresenta o loteamento da escola sobre imagem de satélite, com vértices numerados e tabela de coordenadas UTM, azimutes e distâncias. O quadro de informações traz nome, código SIGEAM, endereço, coordenadoria, área total, perímetro, área edificada e não edificada, além de uma planta de localização no bairro. As plantas usam o sistema SIRGAS 2000 / UTM zona 20S e dados vetoriais processados por sensoriamento remoto.",
  imagens: [
    {
      src: "/atividades/plantas-de-localizacao-das-escolas/planta-ee-itacyara-nogueira-pinho.webp",
      alt: "Planta de localização da EE Itacyara Nogueira Pinho, com o loteamento triangular destacado em amarelo sobre imagem de satélite, vértices numerados e quadro de informações da escola.",
      legenda: "EE Itacyara Nogueira Pinho — Planalto, CDE 04, Manaus.",
      width: 1600,
      height: 1131,
    },
    {
      src: "/atividades/plantas-de-localizacao-das-escolas/planta-ee-maria-da-luz-calderaro.webp",
      alt: "Planta de localização da EE Maria da Luz Calderaro, com o loteamento retangular destacado em amarelo sobre imagem de satélite, vértices numerados e quadro de informações da escola.",
      legenda: "EE Maria da Luz Calderaro — Redenção, CDE 03, Manaus.",
      width: 1600,
      height: 1131,
    },
    {
      src: "/atividades/plantas-de-localizacao-das-escolas/planta-eeti-maria-rodrigues-tapajos.webp",
      alt: "Planta de localização da EETI Maria Rodrigues Tapajós, com o loteamento triangular destacado em amarelo sobre imagem de satélite, vértices numerados e quadro de informações da escola.",
      legenda: "EETI Maria Rodrigues Tapajós — Redenção, CDE 03, Manaus.",
      width: 1600,
      height: 1131,
    },
    {
      src: "/atividades/plantas-de-localizacao-das-escolas/planta-ee-olga-falcone.webp",
      alt: "Planta de localização da EE Olga Falcone, com o loteamento retangular destacado em amarelo sobre imagem de satélite, vértices numerados e quadro de informações da escola.",
      legenda: "EE Olga Falcone — Da Paz, CDE 03, Manaus.",
      width: 1600,
      height: 1131,
    },
  ],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 7.5 Mapa de coordenadorias SEDUC

**Categoria:** Cartografia · **Período:** 2023–2025 · **Atuação:** Participação

**Tipo:** `Cartografia` · **Aplicativos:** `QGIS` · **Linguagens:** —

**O trabalho.** Mapa administrativo das coordenadorias da SEDUC na área urbana de Manaus.

**Minha atuação.** Participação na criação do mapa.

**Imagem**

![Mapa Administrativo das Coordenadorias, com a área urbana de Manaus dividida por bairros contornados com a cor de cada CDE e as escolas marcadas com alfinetes coloridos](../public/atividades/mapa-de-coordenadorias-seduc/mapa-coordenadorias-escolas-sedes.webp)

*Mapa Administrativo das Coordenadorias — escolas e sedes por CDE em Manaus (29/04/2025).*

O que o mapa mostra:

- A área urbana de Manaus com os bairros contornados na cor da sua Coordenadoria Distrital (CDE 01 a 07).
- Cada escola estadual como um alfinete na cor da CDE, com o seu código; as sedes das coordenadorias em destaque.
- Mapa de situação do município de Manaus com a zona urbana destacada, rosa dos ventos, escala gráfica (0 a 6 km) e QR Code.
- Coordenadas geográficas SIRGAS 2000; créditos da equipe de geoprocessamento; data de 29/04/2025.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/mapa-de-coordenadorias-seduc.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Mapa de coordenadorias SEDUC",
  categoria: "cartografia",
  periodo: "2023–2025",
  atuacao: "participacao",
  papel: "Participei da criação do mapa administrativo das coordenadorias da SEDUC em Manaus.",
  descricao:
    "O mapa mostra a área urbana de Manaus dividida entre as sete Coordenadorias Distritais de Educação, com os bairros de cada uma. Cada escola estadual aparece com seu código e a cor da coordenadoria, e as sedes das coordenadorias são destacadas. A versão de abril de 2025 foi produzida pela equipe de geoprocessamento da GETAG, em coordenadas SIRGAS 2000.",
  imagens: [
    {
      src: "/atividades/mapa-de-coordenadorias-seduc/mapa-coordenadorias-escolas-sedes.webp",
      alt: "Mapa Administrativo das Coordenadorias, com a área urbana de Manaus dividida por bairros contornados na cor de cada coordenadoria distrital e as escolas estaduais marcadas com alfinetes coloridos.",
      legenda: "Escolas e sedes por Coordenadoria Distrital em Manaus (abril de 2025).",
      width: 1600,
      height: 1132,
    },
  ],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 7.6 Mapa de coordenadorias de Manaus e coordenadorias regionais

**Categoria:** Cartografia · **Período:** 2023–2025 · **Atuação:** Execução

**Tipo:** `Cartografia` · **Aplicativos:** `QGIS` · **Linguagens:** —

**O trabalho.** Série de mapas da divisão administrativa das coordenadorias da SEDUC: um mapa geral das sete Coordenadorias Distritais de Educação (CDEs) de Manaus, um mapa para cada CDE e o mapa das coordenadorias regionais do interior.

**Minha atuação.** Execução do mapa das coordenadorias da capital e das regionais.

**Nota técnica impressa nos mapas.** A divisão das CDEs é administrativo-institucional, adotada pela SEDUC para gestão e planejamento das escolas. Ela não se confunde com os limites legais dos bairros ou distritos de Manaus e vale apenas para os fins internos da Secretaria.

**Bairros de cada CDE (conforme os mapas)**

| CDE | Bairros |
| --- | --- |
| 01 | Centro, Presidente Vargas, Nossa Senhora Aparecida, 14 de Janeiro, Cachoeirinha, São Francisco |
| 02 | Petrópolis, Japiim, Raiz, Crespo, Betânia, Santa Luzia, Educandos, Morro da Liberdade, São Lázaro, Colônia Oliveira Machado, Vila Buriti, Distrito Industrial I |
| 03 | Redenção, Da Paz, Flores, Alvorada, Parque Dez de Novembro, Dom Pedro I, Chapada, Aleixo, Adrianópolis, Nossa Senhora das Graças, São Geraldo |
| 04 | Ponta Negra, Planalto, Lírio do Vale, Nova Esperança, Santo Agostinho, Compensa, Vila da Prata, São Jorge, Santo Antônio, Glória, São Raimundo |
| 05 | Jorge Teixeira, Distrito Industrial II, Tancredo Neves, São José Operário, Gilberto Mestrinho, Zumbi dos Palmares, Coroado, Armando Mendes, Colônia Antônio Aleixo, Mauazinho, Puraquequara |
| 06 | Cidade Nova, Cidade de Deus, Novo Aleixo |
| 07 | Tarumã-Açu, Tarumã, Lago Azul, Santa Etelvina, Nova Cidade, Colônia Terra Nova, Monte das Oliveiras, Novo Israel, Colônia Santo Antônio |

**Imagens**

![Mapa Administrativo das Coordenadorias Distritais de Manaus, com as sete CDEs em cores diferentes e os nomes dos bairros](../public/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cdes-manaus.webp)

*Mapa Administrativo das Coordenadorias Distritais (CDEs) de Manaus — visão geral (01/10/2025).*

![Mapa da Coordenadoria Distrital 01 em verde, com os bairros Centro, Presidente Vargas, Nossa Senhora Aparecida, 14 de Janeiro, Cachoeirinha e São Francisco](../public/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cde-01.webp)

*CDE 01 (02/10/2025).*

![Mapa da Coordenadoria Distrital 02 em laranja, com bairros como Petrópolis, Japiim, Educandos e Distrito Industrial I](../public/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cde-02.webp)

*CDE 02 (02/10/2025).*

![Mapa da Coordenadoria Distrital 03 em lilás, com bairros como Redenção, Flores, Parque Dez de Novembro e Adrianópolis](../public/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cde-03.webp)

*CDE 03 (02/10/2025).*

![Mapa vertical da Coordenadoria Distrital 04 em azul-claro, com bairros como Ponta Negra, Planalto, Compensa e São Raimundo](../public/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cde-04.webp)

*CDE 04 (02/10/2025), em formato vertical.*

![Mapa da Coordenadoria Distrital 05 em rosa, com bairros como Jorge Teixeira, Coroado, Mauazinho e Puraquequara](../public/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cde-05.webp)

*CDE 05 (02/10/2025).*

![Mapa da Coordenadoria Distrital 06 em amarelo, com os bairros Cidade Nova, Cidade de Deus e Novo Aleixo](../public/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cde-06.webp)

*CDE 06 (02/10/2025).*

![Mapa da Coordenadoria Distrital 07 em azul, com bairros como Tarumã-Açu, Tarumã, Lago Azul e Santa Etelvina](../public/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cde-07.webp)

*CDE 07 (02/10/2025).*

Todos os mapas da série têm o mesmo leiaute: título, marcas da SEDUC e do Governo do Amazonas, nota técnica, rosa dos ventos, escala gráfica, grade de coordenadas, quadro "Conteúdo do mapa", coordenadas geográficas SIRGAS 2000 e créditos da equipe de geoprocessamento.

> A parte **regional** desta atividade está sem imagem na pasta. O mapa "Coordenadorias Regionais – SEDUC" (17/11/2025) foi retirado da pasta do *Mapa de coordenadorias SEDUC* e se encaixa aqui (veja a seção 10).

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/mapa-de-coordenadorias-de-manaus-e-regionais.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Mapa de coordenadorias de Manaus e coordenadorias regionais",
  categoria: "cartografia",
  periodo: "2023–2025",
  atuacao: "execucao",
  papel: "Executei os mapas das coordenadorias distritais de Manaus e das coordenadorias regionais.",
  descricao:
    "A série apresenta a divisão administrativa das sete Coordenadorias Distritais de Educação de Manaus, com um mapa geral e um mapa para cada coordenadoria, indicando os bairros atendidos. Uma nota técnica esclarece que a divisão é administrativo-institucional e não se confunde com os limites legais dos bairros. O mapa das coordenadorias regionais representa as calhas do interior, como Alto Solimões, Juruá, Purus, Madeira e Baixo Amazonas.",
  imagens: [
    {
      src: "/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cdes-manaus.webp",
      alt: "Mapa Administrativo das Coordenadorias Distritais de Manaus, com as sete coordenadorias em cores diferentes e os nomes dos bairros de cada uma.",
      legenda: "Visão geral das sete Coordenadorias Distritais de Manaus (outubro de 2025).",
      width: 1600,
      height: 1131,
    },
    {
      src: "/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cde-01.webp",
      alt: "Mapa da Coordenadoria Distrital 01 em verde, com os bairros Centro, Presidente Vargas, Nossa Senhora Aparecida, 14 de Janeiro, Cachoeirinha e São Francisco.",
      legenda: "Coordenadoria Distrital 01.",
      width: 1600,
      height: 1131,
    },
    {
      src: "/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cde-02.webp",
      alt: "Mapa da Coordenadoria Distrital 02 em laranja, com bairros como Petrópolis, Japiim, Educandos, Vila Buriti e Distrito Industrial I.",
      legenda: "Coordenadoria Distrital 02.",
      width: 1600,
      height: 1131,
    },
    {
      src: "/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cde-03.webp",
      alt: "Mapa da Coordenadoria Distrital 03 em lilás, com bairros como Redenção, Flores, Parque Dez de Novembro, Aleixo e Adrianópolis.",
      legenda: "Coordenadoria Distrital 03.",
      width: 1600,
      height: 1131,
    },
    {
      src: "/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cde-04.webp",
      alt: "Mapa vertical da Coordenadoria Distrital 04 em azul-claro, com bairros como Ponta Negra, Planalto, Compensa, Glória e São Raimundo.",
      legenda: "Coordenadoria Distrital 04.",
      width: 1600,
      height: 2263,
    },
    {
      src: "/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cde-05.webp",
      alt: "Mapa da Coordenadoria Distrital 05 em rosa, com bairros como Jorge Teixeira, Coroado, Armando Mendes, Mauazinho e Puraquequara.",
      legenda: "Coordenadoria Distrital 05.",
      width: 1600,
      height: 1131,
    },
    {
      src: "/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cde-06.webp",
      alt: "Mapa da Coordenadoria Distrital 06 em amarelo, com os bairros Cidade Nova, Cidade de Deus e Novo Aleixo.",
      legenda: "Coordenadoria Distrital 06.",
      width: 1600,
      height: 1131,
    },
    {
      src: "/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/mapa-cde-07.webp",
      alt: "Mapa da Coordenadoria Distrital 07 em azul, com bairros como Tarumã-Açu, Tarumã, Lago Azul, Santa Etelvina e Nova Cidade.",
      legenda: "Coordenadoria Distrital 07.",
      width: 1600,
      height: 1131,
    },
  ],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 7.7 Mapa indígena e educação SEDUC

**Categoria:** Cartografia · **Período:** 2023–2025 · **Atuação:** Execução

**Tipo:** `Cartografia` `Geoprocessamento` · **Aplicativos:** `QGIS` · **Linguagens:** —

**O trabalho.** Mapa das escolas indígenas da rede estadual de educação do Amazonas.

**Minha atuação.** Execução do mapa.

**Imagem**

![Mapa Escolas Indígenas da Rede Estadual de Educação do Amazonas, com as escolas como pontos laranja sobre as terras indígenas hachuradas em verde e a rede hidrográfica](../public/atividades/mapa-indigena-e-educacao-seduc/mapa-escolas-indigenas.webp)

*Escolas indígenas da rede estadual de educação do Amazonas (11/11/2025).*

O que o mapa mostra:

- **Mapa principal:** as escolas indígenas (pontos laranja) sobre as terras indígenas (hachura verde), a rede hidrográfica e os limites municipais, com os nomes dos municípios. As maiores concentrações aparecem no Alto Solimões (Tabatinga, Benjamin Constant, São Paulo de Olivença, Santo Antônio do Içá) e no Alto Rio Negro (São Gabriel da Cachoeira).
- **Alunos matriculados:** mapa auxiliar com círculos proporcionais por escola, em faixas de 1 a 112 matrículas (fonte: SIGEAM, 2024).
- **População indígena:** mapa auxiliar com a população indígena por município (fonte: Censo Demográfico 2022, IBGE).
- **Povos indígenas do Amazonas:** tabela que relaciona cada povo aos municípios onde está presente (por exemplo: Apurinã em Boca do Acre, Coari e Pauini; Baré, Baniwa e Tukano em São Gabriel da Cachoeira).
- Mapa de localização no Brasil, QR Code, coordenadas geográficas SIRGAS 2000 e créditos da equipe de geoprocessamento DETIN/GETAG.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/mapa-indigena-e-educacao-seduc.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Mapa indígena e educação SEDUC",
  categoria: "cartografia",
  periodo: "2023–2025",
  atuacao: "execucao",
  papel: "Produzi o mapa das escolas indígenas da rede estadual de educação do Amazonas.",
  descricao:
    "O mapa localiza as escolas indígenas da rede estadual sobre as terras indígenas, a rede hidrográfica e os limites municipais do Amazonas. Mapas auxiliares mostram os alunos matriculados por escola, com dados do SIGEAM de 2024, e a população indígena por município, com dados do Censo Demográfico 2022 do IBGE. Uma tabela relaciona os povos indígenas aos municípios onde estão presentes.",
  imagens: [
    {
      src: "/atividades/mapa-indigena-e-educacao-seduc/mapa-escolas-indigenas.webp",
      alt: "Mapa Escolas Indígenas da Rede Estadual de Educação do Amazonas, com as escolas como pontos laranja sobre as terras indígenas hachuradas em verde, mapas auxiliares de alunos matriculados e de população indígena e tabela de povos por município.",
      legenda: "Escolas indígenas da rede estadual sobre as terras indígenas do Amazonas (novembro de 2025).",
      width: 1600,
      height: 1132,
    },
  ],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 7.8 Mapa administrativo SEDUC

**Categoria:** Cartografia · **Período:** 2026 · **Atuação:** Execução

**Tipo:** `Cartografia` `Geoprocessamento` · **Aplicativos:** `QGIS` · **Linguagens:** —

**O trabalho.** Mapa administrativo da Secretaria de Estado de Educação e Desporto Escolar do Amazonas, edição 2026.

**Minha atuação.** Execução do mapa. Nos créditos impressos, a **produção cartográfica é atribuída a mim**, e o geoprocessamento, a vetorização e a plotagem, a Diego Silva, Rafael Jesus e a mim.

**Imagem**

![Mapa Administrativo da SEDUC-AM de 2026, com os municípios do Amazonas coloridos por calha administrativa, mapas de detalhe de cada calha nas bordas e um quadro das coordenadorias de Manaus](../public/atividades/mapa-administrativo-seduc/mapa-administrativo-seduc-2026.webp)

*Mapa Administrativo da Secretaria de Estado de Educação e Desporto Escolar do Amazonas — 2026.*

O que o mapa mostra:

- **Mapa central:** municípios do Amazonas coloridos pelas dez calhas administrativas (Alto Solimões, Baixo Amazonas, Capital, Entorno de Manaus, Juruá, Madeira, Médio Solimões, Purus, Rio Negro e Baixo Solimões), com aeroportos, capital, sedes municipais, **escolas da floresta**, portos, rodovias federais e hidrografia.
- **Mapas de detalhe** de cada calha nas bordas, com o total de escolas e a proporção de alunos por município, e o destaque de alunos matriculados (por exemplo: Entorno de Manaus, mais de 50 mil; Alto Solimões, mais de 28 mil; Baixo Amazonas, mais de 26 mil).
- **Quadro de Manaus:** coordenadorias distritais e bairros, com o percentual de matrículas por CDE (mais de 185 mil alunos).
- Mapa de localização no Brasil com o destaque de **mais de 386 mil alunos matriculados** na rede estadual.
- Bandeiras dos municípios por calha, foto de uma escola, QR Code.
- **Informações cartográficas:** coordenadas geográficas, datum SIRGAS 2000 (EPSG:4674), escala 1:2.500.000. **Fontes:** bases vetoriais da SEDUC-AM, IBGE, ANA, OpenStreetMap, Prefeitura de Manaus e prefeituras municipais; imagens de fundo Google Satellite e Esri. **Elaboração:** GETAG; produção cartográfica: Márcio Lobato; Manaus-AM, 2026.
- Arquivo original em altíssima resolução (23.405 × 16.555 px, cerca de 500 dpi), próprio para impressão em grande formato.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/mapa-administrativo-seduc.ts</code></summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Mapa administrativo SEDUC",
  categoria: "cartografia",
  periodo: "2026",
  atuacao: "execucao",
  papel: "Produzi o mapa administrativo da SEDUC de 2026, em que assino a produção cartográfica.",
  descricao:
    "O mapa apresenta a organização administrativa da SEDUC no Amazonas, com os municípios coloridos pelas calhas administrativas, sedes municipais, escolas da floresta, aeroportos, portos, rodovias federais e hidrografia. Mapas de detalhe mostram cada calha com o total de escolas e a proporção de alunos por município, e um quadro destaca as coordenadorias distritais e os bairros de Manaus. Os destaques indicam mais de 386 mil alunos matriculados na rede estadual.",
  imagens: [
    {
      src: "/atividades/mapa-administrativo-seduc/mapa-administrativo-seduc-2026.webp",
      alt: "Mapa Administrativo da SEDUC-AM de 2026, com os municípios do Amazonas coloridos por calha administrativa, mapas de detalhe de cada calha nas bordas e um quadro das coordenadorias e bairros de Manaus.",
      legenda: "Mapa administrativo da SEDUC-AM, edição 2026: calhas, municípios e coordenadorias.",
      width: 1600,
      height: 1132,
    },
  ],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

---

## 8. Migração para a web: painéis e sistema em desenvolvimento (2026)

Em 2026 comecei a levar para a web painéis e sistemas que hoje funcionam no Power BI e no Google Apps Script. São três atividades de autoria minha: os painéis das Políticas Educacionais, o Padrão Mínimo dos Ambientes Escolares e a Gestão de Contratos DETIN. A elas se soma a migração do painel de Avaliação Contínua, que faz parte da manutenção desse painel (seção 6.2).

> **Os antigos continuam em uso.** Os painéis do Power BI e o sistema em Apps Script **não foram descartados**: são os oficiais, os que as áreas usam hoje. As versões web estão em desenvolvimento ou em homologação. Elas reproduzem os mesmos indicadores, regras e cálculos e só devem substituir os antigos depois de validadas pelas áreas responsáveis.

| Atividade | Antigo (em uso) | Novo (em desenvolvimento) | Situação do novo | Minha atuação |
| --- | --- | --- | --- | --- |
| Painel da Recomposição das Aprendizagens | Power BI BI_NGC (seção 6.4) | Painel web na central de painéis | Publicado para validação, com a carga de dados de 03/11/2026 | Autoria |
| Painel da Escola das Adolescências | Power BI BI_NGC (seção 6.5) | Painel web na central de painéis | Publicado para validação, com a carga de dados de 03/11/2026 | Autoria |
| Painel da Avaliação Contínua | Power BI (seção 6.2) | Painel web na mesma central | Migração em andamento; a central ainda abre o Power BI | Manutenção |
| Padrão Mínimo dos Ambientes Escolares | Power BI do Padrão Mínimo, atualizado em 31/08/2026 | Painel web no modelo de painéis da SEDUC | Protótipo pronto e site em construção; prazo em 05/02/2027 | Autoria |
| Gestão de Contratos DETIN | Google Apps Script com planilha como banco | Sistema web com banco PostgreSQL | Em homologação desde 24/11/2026; produção a definir | Autoria |

**O que as migrações têm em comum**

- **Inventário antes do desenho.** Cada medida, filtro e interação do sistema antigo é levantada e documentada antes de qualquer tela nova. Os problemas do antigo também, para que não sejam copiados sem querer.
- **Mesmos números, conferidos por mim.** Comparei os números do site com os do Power BI ou do Apps Script. Quando a área aprova uma regra nova, a diferença fica documentada, com o motivo e o tamanho.
- **Protótipo antes do código.** As telas são desenhadas no FigCraft, para computador e celular, e validadas antes da construção.
- **Padrão de painéis da SEDUC.** Topo com a marca, menu, filtros, indicadores, gráficos e tabelas no mesmo modelo, com tema claro e escuro, layout para celular, navegação por teclado e rodapé com a fonte dos dados.
- **Ferramenta própria para ler o Power BI.** A bi-consulta, em Python, abre o arquivo `.pbix` e extrai tabelas, medidas DAX, Power Query, relacionamentos e tema, e roda consultas SQL sobre os dados.

### 8.1 Painéis web das Políticas Educacionais — Recomposição e Escola das Adolescências

**Categoria:** BI · **Período:** 2026, em desenvolvimento · **Atuação:** Autoria · **Antigo, em uso:** Power BI BI_NGC (seções 6.4 e 6.5)

**Tipo:** `Business Intelligence` `Desenvolvimento web` `Engenharia de dados` `Ciência de dados` `Prototipação` · **Aplicativos:** `Power BI` `Google Sheets` `Supabase` `Vite` `ECharts` `Vercel` `Git` `FigCraft` · **Linguagens:** `JavaScript` `Python` `SQL` `DAX` `HTML/CSS`

**O projeto.** Site que leva para a web o relatório BI_NGC do Power BI, com os painéis do Pacto Nacional pela Recomposição das Aprendizagens e da Escola das Adolescências. Os dois ficam numa central de acesso, "Painéis de Monitoramento — Políticas Educacionais", que também aponta para os painéis que continuam no Power BI. Os dados são os dos formulários do Núcleo de Gestão Curricular (NGC). A versão web está publicada para validação em monitoramentopoliticaseducacionais.vercel.app, e os painéis do Power BI continuam sendo os oficiais.

**Minha atuação.** Autoria da central, dos dois painéis, do tratamento dos dados e da ferramenta que atualiza os dados do site. A migração da Avaliação Contínua, que entra na mesma central, faz parte da manutenção daquele painel (seção 6.2).

**Do Power BI para a web**

| Página do Power BI | No site |
| --- | --- |
| MENU | Central de acesso aos painéis (página inicial) |
| PAINEL RECOMPOSIÇÃO | Painel da Recomposição, com as abas Visão geral, Descrições e escolas e Tabela de escolas |
| PAINEL ESCOLAS DAS ADOLESCENCIAS (visões Geral, Pedagógico e Clubes) | Painel da Escola das Adolescências, com as abas Visão geral, Pedagógico, Clubes e Tabela de escolas |

**Como funciona**

- **Tecnologia:** Vite, JavaScript e ECharts, com publicação na Vercel e versionamento no Git.
- **Caminho dos dados:** planilhas Google dos formulários, regras de tratamento (repositório bi-dados-ngc), banco no Supabase e, por fim, dois arquivos JSON publicados junto com o site. O site não consulta o banco ao abrir, então uma pausa do Supabase não derruba os painéis.
- **Medidas:** levei para o site as medidas DAX do Power BI e testei cada uma, comparando o resultado com o do painel e com consultas SQL feitas direto no `.pbix`.
- **Interação:** filtro cruzado (clicar numa barra, num ponto ou num eixo do radar filtra o painel), filtros guardados no link, gráficos navegáveis pelo teclado, tema claro e escuro e layout próprio para celular.
- **Novidades em relação ao Power BI:** gráfico por coordenadoria na Recomposição e tabela de escolas com busca, ordenação e paginação. Escolas diferentes com o mesmo nome passaram a aparecer separadas.

**Números: Power BI × web.** As regras de tratamento corrigem dois problemas do Power BI. Ele ficava com o envio mais antigo das escolas que responderam mais de uma vez. E identificava a escola só pelo nome, o que juntava escolas homônimas de municípios diferentes e descartava uma das duas escolas do código 32. Por isso, os números diferem um pouco:

| | Power BI (em uso) | Web (base tratada) |
| --- | ---: | ---: |
| Recomposição: escolas | 371 | 369 |
| Recomposição: em Estruturado ou Consolidado | 62,9% | 62,8% |
| Recomposição: pontuação média | 2,75 | 2,74 |
| Escola das Adolescências: escolas | 332 | 333 |
| Escolas abaixo e acima do nível | 93 e 239 | 93 e 240 |
| Escolas com algum clube implementado e não implementado | 272 e 140 | 273 e 140 |

**Avaliação Contínua.** Na central, o painel de Avaliação Contínua (ciclos I, II e III) aparece como "painel externo" e abre o Power BI em nova aba. A migração para a web está em andamento, dentro da manutenção do painel (seção 6.2).

**Imagens**

![Central Painéis de Monitoramento — Políticas Educacionais, com a Recomposição das Aprendizagens no centro e cartões para Escola das Adolescências, Avaliações Contínuas, Escolas Conectadas e painéis indisponíveis](../public/atividades/06-paineis-politicas-educacionais/imagens/01-hub-paineis-monitoramento.webp)

*Central de acesso aos painéis das Políticas Educacionais (versão web, em desenvolvimento).*

![Painel web Ações de Recomposição das Aprendizagens, aba Visão geral, com três indicadores, status das ações e barras de status por indicador](../public/atividades/06-paineis-politicas-educacionais/imagens/02-recomposicao-visao-geral.webp)

*Recomposição das Aprendizagens — Visão geral.*

![Painel web da Recomposição, aba Tabela de escolas, com busca e a situação de cada escola nos nove indicadores](../public/atividades/06-paineis-politicas-educacionais/imagens/04-recomposicao-tabela-de-escolas.webp)

*Recomposição das Aprendizagens — Tabela de escolas.*

![Painel web Escola das Adolescências, aba Visão geral, com quatro indicadores, implementação dos clubes e nível médio por coordenadoria e por município](../public/atividades/06-paineis-politicas-educacionais/imagens/05-adolescencias-visao-geral.webp)

*Escola das Adolescências — Visão geral.*

![Painel web Escola das Adolescências, aba Clubes, com barras de nível 1 a 4 por indicador dos clubes e radar do nível médio](../public/atividades/06-paineis-politicas-educacionais/imagens/06-adolescencias-clubes.webp)

*Escola das Adolescências — Clubes.*

O que as capturas mostram:

- **Central:** Recomposição no centro (369 escolas) e Escola das Adolescências (333 escolas), as duas atualizadas em 03/11/2026. Avaliações Contínuas e Escolas Conectadas aparecem como "painel externo" (abrem o Power BI); Toda Matemática, Amazonas+ Alfabetizado e Escola em Tempo Integral, como "painel indisponível no momento".
- **Recomposição:** 62,8% das respostas em Estruturado ou Consolidado, pontuação média 2,74 de 4 e 369 escolas. Status das ações: em início 279 (8,4%), em desenvolvimento 957 (28,8%), estruturado 1.424 (42,9%) e consolidado 661 (19,9%), com a distribuição em cada um dos nove indicadores.
- **Tabela de escolas:** busca por escola, município ou código, ordenação pelas colunas, situação da escola em cada indicador e data da resposta.
- **Escola das Adolescências:** 333 escolas, nível médio pedagógico 2,53 e dos clubes 2,38, 93 escolas abaixo do nível (27,9%) e 240 acima (72,1%). Clubes: 273 escolas com algum clube implementado e 140 com algum não implementado. Nível médio por coordenadoria e por município, com a linha de corte do nível 2.
- **Clubes:** barras de nível 1 a 4 em cada indicador dos clubes e radar com o nível médio, de 1 (centro) a 4 (borda).
- **Rodapé:** "Desenvolvido por: Departamento de Tecnologia da Informação/GETAG" e fonte de dados NGC.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/06-paineis-politicas-educacionais.ts</code> (arquivo novo)</summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Painéis web das Políticas Educacionais",
  categoria: "bi",
  periodo: "2026 (em desenvolvimento)",
  atuacao: "autoria",
  papel: "Desenvolvi a central de painéis e as versões web da Recomposição das Aprendizagens e da Escola das Adolescências. Conferi os números de cada tela com os do painel no Power BI.",
  descricao:
    "Site que leva para a web os painéis da Recomposição das Aprendizagens e da Escola das Adolescências, que continuam em uso no Power BI enquanto a nova versão está em desenvolvimento. Reúne os painéis numa central de acesso e mantém os mesmos indicadores, com filtro cruzado, tabela de escolas com busca, tema escuro e layout para celular. Os dados vêm dos formulários do NGC, tratados para usar o envio mais recente de cada escola e separar escolas com o mesmo nome.",
  imagens: [
    {
      src: "/atividades/06-paineis-politicas-educacionais/imagens/02-recomposicao-visao-geral.webp",
      alt: "Painel web Ações de Recomposição das Aprendizagens, aba Visão geral, com três indicadores, status das ações e barras de status por indicador.",
      legenda: "Recomposição das Aprendizagens na web: 369 escolas e o status das ações nos nove indicadores.",
      width: 1527,
      height: 789,
    },
    {
      src: "/atividades/06-paineis-politicas-educacionais/imagens/01-hub-paineis-monitoramento.webp",
      alt: "Central Painéis de Monitoramento — Políticas Educacionais, com a Recomposição das Aprendizagens no centro e cartões para os demais painéis.",
      legenda: "Central de acesso aos painéis das Políticas Educacionais.",
      width: 1527,
      height: 789,
    },
    {
      src: "/atividades/06-paineis-politicas-educacionais/imagens/04-recomposicao-tabela-de-escolas.webp",
      alt: "Painel web da Recomposição, aba Tabela de escolas, com busca e a situação de cada escola nos nove indicadores.",
      legenda: "Tabela de escolas com busca, ordenação e a situação em cada indicador.",
      width: 1527,
      height: 789,
    },
    {
      src: "/atividades/06-paineis-politicas-educacionais/imagens/05-adolescencias-visao-geral.webp",
      alt: "Painel web Escola das Adolescências, aba Visão geral, com quatro indicadores, implementação dos clubes e nível médio por coordenadoria e por município.",
      legenda: "Escola das Adolescências na web: 333 escolas, níveis médios e implementação dos clubes.",
      width: 1527,
      height: 789,
    },
    {
      src: "/atividades/06-paineis-politicas-educacionais/imagens/06-adolescencias-clubes.webp",
      alt: "Painel web Escola das Adolescências, aba Clubes, com barras de nível 1 a 4 por indicador dos clubes e radar do nível médio.",
      legenda: "Níveis dos indicadores dos clubes, em barras e em radar.",
      width: 1527,
      height: 789,
    },
  ],
  destaque: true,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 8.2 Padrão Mínimo dos Ambientes Escolares

**Categoria:** BI · **Período:** 2026, em desenvolvimento · **Atuação:** Autoria · **Antigo, em uso:** Power BI "Padrão Mínimo de Qualidade do Ambiente Escolar"

**Tipo:** `Business Intelligence` `Desenvolvimento web` `Engenharia de dados` `Ciência de dados` `Prototipação` · **Aplicativos:** `Power BI` `Google Sheets` `Vite` `ECharts` `Vercel` `Git` `FigCraft` · **Linguagens:** `Python` `JavaScript` `SQL` `DAX` `HTML/CSS`

**O projeto.** O Padrão Mínimo acompanha a conformidade 5S (utilização, ordenação, limpeza e saúde) dos ambientes das escolas estaduais, a partir dos formulários de avaliação preenchidos nas escolas. O indicador principal é a conformidade geral (PMG). Hoje o painel oficial é um relatório do Power BI, com fonte de dados no Núcleo de Gestão e Inteligência (NIG), que também valida os números da nova versão. Estou construindo o site que vai substituí-lo. **Até a validação, o Power BI continua sendo o painel em uso.**

**Minha atuação.** Autoria da migração inteira: inventário do Power BI, protótipos no FigCraft, site, testes e a ferramenta bi-consulta.

**O painel em uso (Power BI)**

| Item | Situação |
| --- | --- |
| Páginas | Visão geral e Visão detalhada |
| Fonte | Duas planilhas Google de formulários (coletas 2025-01 e 2026-02) e o cadastro de escolas; rodapé "Fonte de dados: NIG" |
| Escolas | 496 nas duas coletas: 458 em 2025 e 432 em 2026-02 |
| Última atualização | 31/08/2026 |

O inventário do Power BI encontrou três problemas, que a versão web corrige:

- junta numa barra só escolas diferentes com o mesmo nome (18 nomes se repetem em 41 escolas);
- o botão "Redefinir filtros" esvazia o período e mistura as duas coletas nos cartões (PMG de 93,75% em vez de 94,05%), embora o cartão continue dizendo "2026-02";
- a cor do mapa ignora os filtros de senso e de ambiente.

**Do Power BI para a web**

- **Tecnologia:** Vite, JavaScript e ECharts, publicação na Vercel e Git, com a mesma arquitetura dos painéis das Políticas Educacionais (8.1).
- **Medidas:** levei para o site as medidas DAX do painel e testei cada uma. Com as regras do Power BI, comparei o cálculo com consultas SQL feitas direto no `.pbix` e com um cálculo à parte em Python.
- **Regras novas, aprovadas:** faixas (80% ou mais satisfatório, 60% a 79,99% atenção, abaixo de 60% crítico); diagnóstico em cinco categorias (Excelência Plena, Conformidade em Escopo Reduzido, Atenção, Gargalo Crítico Amplo e Vulnerabilidade Localizada); cobertura (escolas avaliadas ÷ escolas do cadastro); média anual; alerta de queda de 5 pontos percentuais ou mais; e mapa que acompanha os filtros.
- **Protótipo:** 36 telas no FigCraft (18/11/2026), com dados reais nas telas principais. Em 30/11/2026, o painel foi refeito sobre o modelo aprovado de painéis da SEDUC, com menu lateral, e passou a se chamar "Padrão Mínimo dos Ambientes Escolares".

**Números: Power BI × web (coleta 2026/2, sem filtros)**

| | Power BI (em uso) | Web |
| --- | ---: | ---: |
| Conformidade geral (PMG) da rede | 94,05% | 93,94% |
| Escolas avaliadas | 432 | 431 |
| Cobertura (de 627 escolas do cadastro) | 68,9% | 68,7% |
| Escolas satisfatórias, em atenção e críticas | 420, 12 e 0 | 417, 14 e 0 |

A diferença é de propósito. Três regras aprovadas mudam o resultado: o envio mais recente de cada escola, a correção de oito códigos de escola e, no empate entre avaliadores, "na dúvida, não conforme". Só a regra do empate tira 0,11 ponto do PMG da rede em 2026/2. O Power BI arredonda o PMG para 94,1% no cartão. Com as regras dele, o cálculo do site chega aos mesmos números do `.pbix`.

**Situação.** No ProjectFlow, "Dashboard Padrão Mínimo de qualidade" está em andamento, com 82% e prazo em 05/02/2027.

**Imagens**

![Painel do Power BI Padrão Mínimo de Qualidade do Ambiente Escolar, com filtros no topo, cinco cartões de conformidade, evolução histórica, conformidade por ambiente, panoramas por município, coordenadoria e escola e mapa de status](../public/atividades/07-padrao-minimo-ambientes-escolares/imagens/02-power-bi-atual.webp)

*O painel em uso: Power BI do Padrão Mínimo, coleta 2026-02, atualizado em 31/08/2026.*

![Protótipo web do Padrão Mínimo, Resumo da coleta, com cinco cartões, situação e diagnóstico das escolas, mapa por faixa, coordenadorias e principais pontos da coleta](../public/atividades/07-padrao-minimo-ambientes-escolares/imagens/03-prototipo-resumo-da-coleta.webp)

*Protótipo no FigCraft: Resumo da coleta 2026/2, com dados reais.*

![Protótipo web do Padrão Mínimo, Visão detalhada, aba Escolas, com escolas por nível de conformidade, como as escolas foram avaliadas e tabela de escolas](../public/atividades/07-padrao-minimo-ambientes-escolares/imagens/04-prototipo-escolas.webp)

*Protótipo no FigCraft: Visão detalhada, aba Escolas, com dados reais.*

![Protótipo do Padrão Mínimo no celular, aba Ambientes, com o cartão da conformidade geral e a conformidade da sala de recurso](../public/atividades/07-padrao-minimo-ambientes-escolares/imagens/05-prototipo-celular-ambientes.webp)

*Protótipo no celular: aba Ambientes, com dados reais (recorte sem o rodapé).*

![Painel do Padrão Mínimo no modelo de painéis da SEDUC, com menu lateral, oito cartões, situação das escolas, mapa, coordenadorias e principais pontos da coleta](../public/atividades/07-padrao-minimo-ambientes-escolares/imagens/06-modelo-seduc-resumo.webp)

*O desenho atual, no modelo de painéis da SEDUC (30/11/2026). Dados fictícios.*

O que as capturas mostram:

- **Power BI (em uso):** conformidade geral de 94,1% em 2026-02, com 432 unidades e 26 ambientes; sensos com 91,4% (utilização), 93,8% (ordenação), 94,9% (limpeza) e 96,8% (saúde); evolução 2025-01 × 2026-02; conformidade e aplicabilidade por ambiente; panoramas por município, coordenadoria e escola; mapa de status no Azure Maps; última atualização em 31/08/2026.
- **Resumo da coleta (web):** PMG de 93,9% (+0,6 ponto sobre 2025), 431 de 627 escolas (68,7%) e aplicabilidade de 85,2%. Situação: 417 escolas satisfatórias, 14 em atenção e nenhuma crítica. Diagnóstico: 330 em Excelência Plena, 87 em Escopo Reduzido e 14 em Atenção. "Principais pontos": a quadra esportiva é o ambiente com menor conformidade (62,3%); o item 26.2 (PPP atualizado) tem 145 escolas não conformes; 11 escolas caíram de faixa.
- **Escolas (web):** escolas por nível de conformidade (39 com 100% e 200 entre 95% e 99,9%), escolas avaliadas por três avaliadores ou mais (415) e tabela com PMG, média de 2026, variação, aplicabilidade, não conformidades e avaliadores.
- **Celular:** cartões em carrossel e conformidade por ambiente, com trajetória, coordenadorias e perguntas.
- **Modelo SEDUC:** menu lateral com Visão geral (Resumo da coleta, Ambientes e Histórico) e Visão detalhada (Escolas, Questionário e Matriz), oito cartões e tema escuro no pé do menu. Os números são fictícios (coleta 2029/2).

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/07-padrao-minimo-ambientes-escolares.ts</code> (arquivo novo)</summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Padrão Mínimo dos Ambientes Escolares (web)",
  categoria: "bi",
  periodo: "2026 (em desenvolvimento)",
  atuacao: "autoria",
  papel: "Conduzo a migração do painel do Power BI para a web: inventário, protótipos no FigCraft e desenvolvimento do site. Testei cada medida e comparei o resultado com o do painel original.",
  descricao:
    "Site que vai substituir o painel do Power BI que acompanha a conformidade 5S dos ambientes das escolas estaduais, que continua em uso enquanto a versão web está em desenvolvimento. Mostra a conformidade geral, os quatro sensos, a situação e o diagnóstico de cada escola, os ambientes, o histórico das coletas e a cobertura da rede. Regras novas, aprovadas com o NIG, corrigem distorções do painel antigo, como escolas com o mesmo nome reunidas numa só.",
  imagens: [
    {
      src: "/atividades/07-padrao-minimo-ambientes-escolares/imagens/03-prototipo-resumo-da-coleta.webp",
      alt: "Protótipo web do Padrão Mínimo, Resumo da coleta, com cinco cartões, situação e diagnóstico das escolas, mapa por faixa, coordenadorias e principais pontos da coleta.",
      legenda: "Resumo da coleta 2026/2: conformidade geral de 93,9% em 431 escolas avaliadas.",
      width: 1440,
      height: 1573,
    },
    {
      src: "/atividades/07-padrao-minimo-ambientes-escolares/imagens/06-modelo-seduc-resumo.webp",
      alt: "Painel do Padrão Mínimo no modelo de painéis da SEDUC, com menu lateral, oito cartões, situação das escolas, mapa, coordenadorias e principais pontos da coleta.",
      legenda: "O desenho atual, no modelo de painéis da SEDUC (dados fictícios).",
      width: 1440,
      height: 1550,
    },
    {
      src: "/atividades/07-padrao-minimo-ambientes-escolares/imagens/04-prototipo-escolas.webp",
      alt: "Protótipo web do Padrão Mínimo, Visão detalhada, aba Escolas, com escolas por nível de conformidade, como as escolas foram avaliadas e tabela de escolas.",
      legenda: "Visão detalhada: escolas por nível de conformidade e tabela de escolas.",
      width: 1440,
      height: 1489,
    },
    {
      src: "/atividades/07-padrao-minimo-ambientes-escolares/imagens/05-prototipo-celular-ambientes.webp",
      alt: "Protótipo do Padrão Mínimo no celular, aba Ambientes, com o cartão da conformidade geral e a conformidade da sala de recurso.",
      legenda: "Versão para celular: conformidade por ambiente.",
      width: 390,
      height: 1230,
    },
    {
      src: "/atividades/07-padrao-minimo-ambientes-escolares/imagens/02-power-bi-atual.webp",
      alt: "Painel do Power BI Padrão Mínimo de Qualidade do Ambiente Escolar, com filtros no topo, cinco cartões de conformidade, gráficos, panoramas e mapa de status.",
      legenda: "O painel do Power BI, que continua em uso até a validação da versão web.",
      width: 1600,
      height: 915,
    },
  ],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 8.3 Gestão de Contratos DETIN

**Categoria:** Sistemas · **Período:** 2026, em homologação · **Atuação:** Autoria · **Antigo, em uso:** sistema em Google Apps Script com uma planilha como banco

**Tipo:** `Desenvolvimento web` `Banco de dados` `Prototipação` · **Aplicativos:** `Next.js` `PostgreSQL` `Docker` `Vercel` `Git` `FigCraft` `Google Apps Script` · **Linguagens:** `TypeScript` `SQL` `JavaScript`

**O projeto.** Sistema de gestão de contratos, termos aditivos e execução financeira: parcelas, empenhos, liquidações, pagamentos e reconhecimento de dívida. Substitui o sistema anterior, feito em Google Apps Script com uma planilha como banco de dados, **sem mudar o que a equipe usa**. As telas, as regras e os cálculos são os do Apps Script (versão 130, validada pela equipe). O que muda é a gravação, que sai da planilha para um banco PostgreSQL, e o acesso, que ganha login próprio. Os requisitos estão no documento "Gestão de Contratos e Execução Financeira", versão 0.7. **Até a produção, o sistema em Apps Script continua sendo o que está em uso.**

**Minha atuação.** Autoria: desenvolvi o sistema sozinho, da arquitetura e do banco de dados aos protótipos, às telas e aos testes.

**Como funciona**

- **Tecnologia:** Next.js com TypeScript e PostgreSQL. No desenvolvimento, o banco e o sistema rodam em Docker; a homologação está na Vercel, com as funções na região de São Paulo.
- **Motor das regras:** a cada chamada, o código das regras do Apps Script roda sobre uma planilha montada em memória a partir do banco. Nas gravações, as linhas que mudaram viram comandos SQL numa transação única, que grava tudo ou nada.
- **Banco:** migrações numeradas, 15 tabelas e 7 visões no esquema dos contratos e um esquema separado para usuários e sessões. O próprio banco garante as regras que não dependem de contas (processo único, vínculos do mesmo contrato, listas fechadas, CNPJ válido) e calcula os saldos e o valor vigente.
- **Acesso:** chave de acesso entregue por link de uso único (24 horas), mostrada uma vez e guardada só como hash; sessão que fecha com 30 minutos parada ou 10 horas no total; limite de tentativas erradas por computador.
- **Cinco funções:** Administrador, Assessoria, Fiscal, Gestor de contrato e Consulta. As três últimas veem só os contratos escolhidos na conta, e a Consulta só lê.
- **Telas:** Dashboard (Visão geral, Cronograma e Contratos); Contratos, com os termos aditivos na linha e o detalhamento em abas; Execução financeira (Empenhos, Parcelas, Liquidações e pagamentos, Reconhecimento de dívida); Relatórios (Por contrato, Mapa de parcelas, Lista de parcelas e Histórico consolidado), com exportação; Usuários e Minha conta.
- **Protótipo:** 80 telas no FigCraft (61 de computador e 19 de celular), no modelo de painéis da SEDUC adaptado a um sistema, com login, formulários, painel de edição e confirmação das ações de risco.

**Conferência no fechamento da migração (11/12/2026)**

- **Paridade:** comparei os totais de cada contrato (vigente, empenhado, liquidado e pago) em todas as telas, e os números são iguais. A única diferença vem do código antigo: o empenhado dos Relatórios não soma os reforços de empenho, como já acontecia na tela do Apps Script. Ela ficou registrada para correção numa entrega à parte.
- **Navegador:** conferi 22 páginas com quatro funções, de 360 a 1440 px de largura, sem rolagem lateral nem erro no console. Fiscal e Consulta não alcançam as páginas que a função não permite.
- **Acessibilidade:** conferi as telas pelas regras WCAG 2.0, 2.1 e 2.2 (níveis A e AA), nos temas claro e escuro, e corrigi os três problemas que encontrei.
- **Testes:** testei as regras e os cálculos num banco separado, no Docker.

**Situação.** Em homologação desde 24/11/2026. A produção ainda está a definir: antes dos dados reais, ela precisa de ambiente e banco próprios e de conexão protegida. No ProjectFlow, "BI - Contratos e Pagamentos DETIN" está em andamento, com 98%, entre 11/08/2026 e 31/12/2026, e prioridade crítica.

**Imagens**

As telas são do protótipo no FigCraft. Empresas, pessoas, contratos e valores são **fictícios**, para preservar a integridade e a particularidade dos dados dos projetos em que trabalhei.

![Tela Entrar do sistema Gestão de Contratos, com a faixa azul da marca à esquerda e o campo da chave de acesso à direita](../public/atividades/08-gestao-de-contratos-detin/imagens/01-entrar.webp)

*Tela de entrada, com a chave de acesso.*

![Dashboard do sistema Gestão de Contratos, com cinco indicadores, barra de onde está o valor vigente, gráfico previsto por realizado por mês e lista do que precisa de atenção](../public/atividades/08-gestao-de-contratos-detin/imagens/02-dashboard-visao-geral.webp)

*Dashboard — Visão geral (dados fictícios).*

![Página Contratos com um contrato aberto mostrando os termos aditivos, valores e vigências, e a lista dos demais contratos com execução e situação](../public/atividades/08-gestao-de-contratos-detin/imagens/03-contrato-com-termos-aditivos.webp)

*Contratos, com os termos aditivos de um contrato abertos na linha (dados fictícios).*

![Página Liquidações e pagamentos, com filtros, aviso do valor a pagar e tabela de liquidações com contrato, empenho, parcela, valor e situação](../public/atividades/08-gestao-de-contratos-detin/imagens/04-liquidacoes-e-pagamentos.webp)

*Execução financeira — Liquidações e pagamentos (dados fictícios).*

![Dashboard do sistema Gestão de Contratos no celular, com os indicadores em coluna](../public/atividades/08-gestao-de-contratos-detin/imagens/05-celular-dashboard.webp)

*Dashboard no celular, primeira tela (dados fictícios).*

O que as telas mostram:

- **Entrar:** faixa da marca com as três frases do sistema e o campo da chave de acesso, com "Perdi a chave ou ainda não tenho acesso".
- **Dashboard:** 27 de 30 contratos vigentes, 7 vencendo em 60 dias; valor vigente, empenhado (85% do vigente), liquidado (81% do empenhado) e pago (90,2% do liquidado); onde está o valor vigente (pago, liquidado a pagar, empenhado sem liquidar e a empenhar); previsto × realizado por mês; e 103 pendências, da mais grave para a menos grave.
- **Contratos:** cada contrato com o termo atual, a vigência, o valor vigente, a barra de execução e a situação (vigente, vence em 29 dias, suspenso, inconsistente). O contrato aberto mostra o valor inicial, os acréscimos, as supressões, o valor vigente e o valor mensal, termo a termo.
- **Liquidações e pagamentos:** aviso do valor a pagar, filtros por contrato, situação e mês e, em cada liquidação, a nota, o empenho, a parcela, o valor e o pagamento.
- **Celular:** indicadores em coluna, com o filtro e o tema no topo.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/08-gestao-de-contratos-detin.ts</code> (arquivo novo)</summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Gestão de Contratos DETIN",
  categoria: "sistemas",
  periodo: "2026 (em homologação)",
  atuacao: "autoria",
  papel: "Desenvolvi sozinho o sistema web que substitui o controle de contratos feito em Google Apps Script: banco de dados, protótipos e telas. Fiz também os testes.",
  descricao:
    "Sistema de gestão de contratos, termos aditivos e execução financeira, com empenhos, parcelas, liquidações, pagamentos e reconhecimento de dívida. Substitui o sistema anterior, feito em Google Apps Script com uma planilha como banco, sem mudar as telas, as regras e os cálculos que a equipe já usa, e grava tudo num banco PostgreSQL. Tem login por chave de acesso, cinco funções com acesso por contrato, dashboard, relatórios com exportação e versão para celular. Está em homologação, e o sistema antigo continua em uso até a validação.",
  imagens: [
    {
      src: "/atividades/08-gestao-de-contratos-detin/imagens/02-dashboard-visao-geral.webp",
      alt: "Dashboard do sistema Gestão de Contratos, com cinco indicadores, barra de onde está o valor vigente, gráfico previsto por realizado por mês e lista do que precisa de atenção.",
      legenda: "Dashboard da Gestão de Contratos (dados fictícios).",
      width: 1440,
      height: 1180,
    },
    {
      src: "/atividades/08-gestao-de-contratos-detin/imagens/03-contrato-com-termos-aditivos.webp",
      alt: "Página Contratos com um contrato aberto mostrando os termos aditivos, valores e vigências, e a lista dos demais contratos com execução e situação.",
      legenda: "Contratos, com os termos aditivos abertos na linha (dados fictícios).",
      width: 1440,
      height: 1816,
    },
    {
      src: "/atividades/08-gestao-de-contratos-detin/imagens/04-liquidacoes-e-pagamentos.webp",
      alt: "Página Liquidações e pagamentos, com filtros, aviso do valor a pagar e tabela de liquidações com contrato, empenho, parcela, valor e situação.",
      legenda: "Execução financeira: liquidações e pagamentos (dados fictícios).",
      width: 1440,
      height: 1480,
    },
    {
      src: "/atividades/08-gestao-de-contratos-detin/imagens/01-entrar.webp",
      alt: "Tela Entrar do sistema Gestão de Contratos, com a faixa azul da marca à esquerda e o campo da chave de acesso à direita.",
      legenda: "Entrada no sistema com chave de acesso.",
      width: 1440,
      height: 1000,
    },
    {
      src: "/atividades/08-gestao-de-contratos-detin/imagens/05-celular-dashboard.webp",
      alt: "Dashboard do sistema Gestão de Contratos no celular, com os indicadores em coluna.",
      legenda: "Dashboard no celular (dados fictícios).",
      width: 390,
      height: 844,
    },
  ],
  destaque: true,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

---

# Parte II — Projetos externos

Cinco trabalhos feitos fora da SEDUC: três da graduação em Geografia, de 2024, um deles publicado como artigo em 2026, a participação no mapeamento de rotas fluviais da SEMED, de 2023, e uma prancha técnica para um cliente privado, de 2025.

## 9. Trabalhos acadêmicos, órgão municipal e cliente privado (2023 a 2026)

Os cinco trabalhos desta seção não são da SEDUC. Três são da graduação em Geografia, um é a participação voluntária no mapeamento de rotas fluviais da Secretaria Municipal de Educação (SEMED) e um é uma prancha técnica feita para um cliente privado. Entram no relatório porque usam a mesma base técnica do trabalho na GETAG: o tratamento de bases oficiais ou de dados de campo e a produção cartográfica em SIG, as mesmas competências do georreferenciamento das escolas, do GeoServer e do Portal GEO. Juntos, cobrem todas as escalas: o estado e o município na monografia, uma comunidade ribeirinha levantada casa a casa, uma bacia urbana analisada com sensoriamento remoto e, por fim, um único lote. O mapeamento da SEMED acrescenta o trabalho de campo em rotas fluviais.

As pastas 02 a 05 trazem um `relatorio.md` com o que foi extraído do documento original. As informações abaixo vêm desses arquivos e foram conferidas com as imagens; as divergências estão na seção 10. Na Centenário, a fonte principal passou a ser o artigo publicado. A pasta da SEMED (09) tem só a foto de campo; os demais dados vêm das minhas respostas para o currículo.

**Categoria no site.** O site tem só quatro categorias: sistemas, geoprocessamento, BI e cartografia. Nos blocos, os três trabalhos acadêmicos e a prancha do cliente privado ficaram em `cartografia`, porque em todos a minha parte é a produção cartográfica. O mapeamento da SEMED ficou em `geoprocessamento`, porque a entrega principal é a base das rotas. Para separá-los seria preciso criar uma categoria nova no código (veja a seção 10).

### 9.1 Monografia — Dinâmica espacial e o circuito espacial da mineração de ouro em Humaitá

**Categoria:** Cartografia (trabalho acadêmico) · **Período:** 2024 · **Atuação:** Autoria · **Destaque**

**Tipo:** `Pesquisa acadêmica` `Geoprocessamento` `Cartografia` · **Aplicativos:** `QGIS` `Excel` · **Linguagens:** —

**O trabalho.** Monografia de conclusão do bacharelado em Geografia da UFAM sobre a dinâmica espacial da mineração de ouro em Humaitá, no sul do Amazonas, entre 2010 e 2024. Parte dos conceitos de circuito espacial da produção e de círculos de cooperação no espaço, de Milton Santos, para tratar a extração de ouro não como atividade isolada, mas como um circuito que liga extração, transporte, beneficiamento e venda nas escalas local, regional e global. O texto mostra como as políticas de integração da Amazônia, as rodovias BR-319 e BR-230 e o rio Madeira fizeram de Humaitá um entreposto logístico do ouro. A parte empírica trata 15 anos de processos minerários do SIGMINE, agrupados em cinco triênios, e os leva para mapas próprios.

**Minha atuação.** Autoria da monografia, do tratamento dos dados do SIGMINE e dos três mapas.

| Campo | Valor |
| --- | --- |
| Tipo | Monografia de conclusão de curso, com 48 páginas e 3 capítulos |
| Instituição | Universidade Federal do Amazonas (UFAM), bacharelado em Geografia, concluído em 2024 |
| Recorte | Município de Humaitá (AM), de 2010 a 2024 |
| Base teórica | Milton Santos: circuito espacial da produção e círculos de cooperação no espaço |
| Dados | SIGMINE, o Sistema de Informações Geográficas da Mineração (ANM/MME), acessado em 11/12/2024 |
| Ferramentas | QGIS para os mapas e a análise espacial; Excel para tabular e plotar |
| Mapas | 3 de minha autoria, em coordenadas geográficas SIRGAS 2000, Manaus, 2024 |

**Objetivos.** O objetivo geral é analisar a dinâmica espacial da mineração de ouro em Humaitá. Os específicos são identificar os sujeitos sociais, econômicos e políticos envolvidos, entender Humaitá como parte dos processos gerais da mineração de ouro na Amazônia e mapear a distribuição e a extensão da atividade no município.

**Estrutura**

- **Capítulo I — Circuito espacial da exploração do ouro na Amazônia:** a formação histórica da mineração na região, as políticas territoriais a partir dos anos 1960 (PIN, SUDAM, "integrar para não entregar"), a corrida do ouro dos anos 1970 a 1990 e o arcabouço conceitual de Milton Santos.
- **Capítulo II — A mineração de ouro em Humaitá, sujeitos e escalas:** o ouro como commodity, do padrão-ouro a Bretton Woods e ao câmbio flutuante, e a posição de Humaitá entre o rio Madeira e as rodovias federais.
- **Capítulo III — Distribuição espacial dos processos de mineração:** o método e a análise dos processos do SIGMINE em cinco triênios, com os mapas.

**Método.** Os processos minerários do SIGMINE foram importados e tratados em SIG, tabulados no Excel e analisados triênio a triênio. Depois vieram a identificação dos agentes e dos círculos de cooperação (empresas, poder público, órgãos reguladores, cooperativas e garimpeiros) e a produção dos mapas. Por decisão de método, os agentes não são citados pelo nome, para manter a imparcialidade do estudo e não expor pessoas.

**Resultado central: processos minerários por triênio (fonte: SIGMINE)**

| Triênio | Processos | Fases | Leitura do trabalho |
| --- | ---: | --- | --- |
| 2010–2012 | 36 | 22 em disponibilidade, 9 de lavra garimpeira, 5 requerimentos de pesquisa | Preparação e catalogação de áreas com potencial mineral; extração ainda pequena diante das áreas disponíveis |
| 2013–2015 | 3 | 1 apto para disponibilidade, 1 requerimento de pesquisa, 1 requerimento de lavra garimpeira | Forte desaceleração, atribuída aos desafios logísticos e ambientais e à queda do preço do ouro a partir de 2013 |
| 2016–2018 | 136 | 134 requerimentos de lavra garimpeira, 2 em disponibilidade | Pico, com cooperativas e agentes privados mais fortes; ao mesmo tempo, mais exigências ambientais e atuação mais firme do IBAMA e da Polícia Federal |
| 2019–2021 | 5 | 2 aptos para disponibilidade, 2 requerimentos de pesquisa, 1 autorização de pesquisa | Reorganização cautelosa, em áreas já conhecidas |
| 2022–2024 | 17 | 13 requerimentos de lavra garimpeira, 3 autorizações de pesquisa, 1 requerimento de pesquisa | Retomada, com predomínio da lavra garimpeira |
| **Total (calculado)** | **197** | | |

O salto de 2016–2018 e a queda seguinte são o achado central: o número de processos acompanha o preço internacional do ouro e as mudanças na regulação.

**Principais conclusões**

- O circuito do ouro em Humaitá liga agentes de escalas muito diferentes: garimpeiros individuais, cooperativas familiares, corporações transnacionais, o Estado e organizações socioambientais.
- Às margens do rio Madeira e no cruzamento da BR-319 com a BR-230, Humaitá se consolidou como entreposto da atividade, com pontos de venda de ouro, lojas de equipamentos, estaleiros, sindicatos e cooperativas.
- O volume de registros sobe e desce com o preço internacional do ouro e com a regulação, o que mostra um sistema dependente de fatores externos.
- O resultado é ambíguo: a economia local se movimenta, mas convive com desmatamento, contaminação por mercúrio e conflitos em áreas protegidas e terras indígenas, e a informalidade e a concentração dos lucros limitam o benefício para a população.

**Imagens**

![Mapa do estado do Amazonas com pontos de garimpo, mina e ocorrência não determinada, concentrados no sul e no sudeste do estado](../public/atividades/02-monografia-mineracao-ouro-humaita/imagens/01-ocorrencia-atividade-aurifera-amazonas.webp)

*Ocorrência de atividade aurífera no Amazonas, por tipo de atividade. SIRGAS 2000, Manaus, 2024.*

![Mapa de localização de Humaitá sobre imagem de satélite, com o rio Madeira cortando o município e as rodovias BR-319 e BR-230](../public/atividades/02-monografia-mineracao-ouro-humaita/imagens/02-localizacao-humaita.webp)

*Localização do município de Humaitá (AM), com o rio Madeira e as rodovias BR-319 e BR-230. SIRGAS 2000, Manaus, 2024.*

![Mapa de Humaitá com os polígonos dos processos minerários de ouro entre 2010 e 2024, hachurados por triênio e concentrados ao longo do rio Madeira](../public/atividades/02-monografia-mineracao-ouro-humaita/imagens/03-processos-auriferos-2010-2024.webp)

*Processos auríferos em Humaitá de 2010 a 2024, por triênio. Fonte impressa no mapa: Ministério de Minas e Energia. SIRGAS 2000, Manaus, 2024.*

O que os mapas mostram:

- **Ocorrência de atividade aurífera no Amazonas:** pontos de garimpo (vermelho), mina (amarelo) e ocorrência não determinada (azul) sobre os limites municipais e a hidrografia, com mapa de situação no Brasil e escala gráfica de 0 a 300 km. As ocorrências se concentram no sul e no sudeste do estado; há outras dispersas no norte e no noroeste, perto das fronteiras.
- **Localização de Humaitá:** o limite municipal sobre imagem de satélite, o rio Madeira, as rodovias BR-319 e BR-230 e a sede urbana, com os municípios vizinhos (Canutama, Tapauá, Manicoré, Novo Aripuanã, Apuí e Porto Velho) e o mapa de situação no Amazonas.
- **Processos auríferos 2010–2024:** os polígonos dos processos hachurados por triênio (vermelho, amarelo, verde, laranja e roxo) sobre imagem de satélite. Eles se alinham ao longo do rio Madeira, com os maiores blocos no norte do município; os de 2013–2015 e 2016–2018 aparecem também a sudoeste, perto da BR-319. É o mapa-síntese do trabalho e a capa sugerida.

**Ligação com o trabalho na SEDUC.** A monografia reúne num só projeto o que depois apliquei na GETAG: produção cartográfica em SIG, tratamento de uma base oficial georreferenciada e análise espacial.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/02-monografia-mineracao-ouro-humaita.ts</code> (arquivo novo)</summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Dinâmica espacial e o circuito espacial da mineração de ouro em Humaitá",
  categoria: "cartografia",
  periodo: "2024",
  atuacao: "autoria",
  papel: "Escrevi a monografia de conclusão do bacharelado em Geografia da UFAM, tratei os dados do SIGMINE e produzi os três mapas do trabalho.",
  descricao:
    "Monografia de conclusão do bacharelado em Geografia da UFAM sobre a dinâmica espacial da mineração de ouro em Humaitá, no sul do Amazonas, entre 2010 e 2024. A partir do conceito de circuito espacial da produção, de Milton Santos, o trabalho mostra como o rio Madeira e as rodovias BR-319 e BR-230 fizeram do município um entreposto do ouro. Os processos minerários do SIGMINE foram tratados em SIG e agrupados em cinco triênios, com um pico de requerimentos de lavra garimpeira entre 2016 e 2018. Os três mapas são de minha autoria e mostram a atividade no estado, a localização do município e os processos ao longo do rio Madeira.",
  imagens: [
    {
      src: "/atividades/02-monografia-mineracao-ouro-humaita/imagens/03-processos-auriferos-2010-2024.webp",
      alt: "Mapa de Humaitá com os polígonos dos processos minerários de ouro entre 2010 e 2024, coloridos por triênio e concentrados ao longo do rio Madeira.",
      legenda: "Processos auríferos em Humaitá (AM), de 2010 a 2024, por triênio, a partir do SIGMINE.",
      width: 2048,
      height: 1448,
    },
    {
      src: "/atividades/02-monografia-mineracao-ouro-humaita/imagens/01-ocorrencia-atividade-aurifera-amazonas.webp",
      alt: "Mapa do estado do Amazonas com pontos de garimpo, mina e ocorrência não determinada, concentrados no sul e no sudeste do estado.",
      legenda: "Ocorrência de atividade aurífera no Amazonas, por tipo de atividade.",
      width: 2048,
      height: 1448,
    },
    {
      src: "/atividades/02-monografia-mineracao-ouro-humaita/imagens/02-localizacao-humaita.webp",
      alt: "Mapa de localização de Humaitá, no sul do Amazonas, sobre imagem de satélite, com o rio Madeira cortando o município e as rodovias BR-319 e BR-230.",
      legenda: "Localização de Humaitá (AM), com o rio Madeira e as rodovias BR-319 e BR-230.",
      width: 2048,
      height: 1448,
    },
  ],
  destaque: true,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 9.2 Diagnóstico socioambiental da comunidade Centenário, Itacoatiara (AM)

**Categoria:** Cartografia (trabalho acadêmico) · **Período:** 2024–2026 (campo e mapas em 2024, artigo publicado em 2026) · **Atuação:** Participação · **Destaque**

**Tipo:** `Pesquisa acadêmica` `Cartografia` `Coleta de dados` `Análise ambiental` · **Aplicativos:** `QGIS` `Google Maps` `GPS portátil` · **Linguagens:** —

**O trabalho.** Pesquisa participativa com a comunidade ribeirinha Centenário, que ocupa há mais de um século a margem do rio Amazonas, em Itacoatiara. Foi feita na UFAM, nas disciplinas Geografia Agrária e Diagnóstico Socioambiental e Ação Participativa, e teve dois resultados: um **relatório de diagnóstico**, de 2024, com 44 páginas, e um **artigo científico**, publicado em 31/08/2026 na *Revista Verde Grande*, da Universidade Estadual de Montes Claros (Unimontes). Em 2024, a vazante histórica impediu os navios porta-contêineres de chegar aos portos de Manaus, e parte da estrutura portuária foi levada para Itacoatiara. Um dos portos provisórios, em operação desde 12/09/2024, ficou a cerca de 500 metros da comunidade, num quadro de especulação imobiliária, medições de terreno e prejuízo à pesca. O artigo analisa essas tensões e as injustiças espaciais que a comunidade vive e propõe um caminho para garantir a posse da terra.

**Minha atuação.** Coautoria do artigo (sou o 3º de 5 autores) e do relatório que deu origem a ele (2º de 10 autores), e autoria da cartografia: os dois mapas e o croqui manual. Coletei coordenadas em campo com GPS portátil e celular e integrei os dados no QGIS para gerar os mapas de localização e de organização interna da comunidade. O **mapa de localização foi publicado no artigo**, como Figura 03, com o crédito coletivo "Os Autores". O mapa de organização e o croqui ficaram só no relatório, em que o croqui é atribuído a mim pelo nome na legenda da figura.

**O artigo publicado**

| Campo | Valor |
| --- | --- |
| Título | Entre rios, portos e cidade: a comunidade Centenário e as injustiças espaciais no município de Itacoatiara (AM – Brasil) |
| Autores | Acácio Justino Frota, Ivo Samuel Gomes de Moraes, **Márcio Victor Neves Lobato**, Thiago Oliveira Neto e Tiago Maiká Müller Schwade |
| Periódico | *Revista Verde Grande: Geografia e Interdisciplinaridade* (Unimontes), ISSN 2675-2395 |
| Edição | v. 8, n. 2, 2026, p. 4-36 |
| DOI | [10.46551/rvg26752395202620436](https://doi.org/10.46551/rvg26752395202620436) |
| Datas | Recebido em 28/12/2024, aceito em 16/02/2026 e publicado em 31/08/2026 |
| Palavras-chave | Tensões; Injustiças espaciais; Centenário |
| Licença | Creative Commons BY-NC-ND: pode ser compartilhado com crédito, sem uso comercial e sem modificações |
| Promoção e apoio | Departamento de Geografia da UFAM, pelo laboratório DABUKURI; FAPEAM, CAPES, UFAM e Comissão Pastoral da Terra (CPT) |

> **Como citar:** FROTA, A. J.; MORAES, I. S. G. de; LOBATO, M. V. N.; OLIVEIRA NETO, T.; SCHWADE, T. M. M. Entre rios, portos e cidade: a comunidade Centenário e as injustiças espaciais no município de Itacoatiara (AM – Brasil). **Revista Verde Grande: Geografia e Interdisciplinaridade**, Montes Claros, v. 8, n. 2, p. 4-36, 2026. DOI: 10.46551/rvg26752395202620436.

**A pesquisa**

| Campo | Valor |
| --- | --- |
| Instituição | UFAM — Instituto de Filosofia, Ciências Humanas e Sociais (IFCHS), Departamento de Geografia |
| Disciplinas | Geografia Agrária; Diagnóstico Socioambiental e Ação Participativa |
| Campo | 21 a 24/10/2024, com três pernoites na comunidade; as fotos de campo são de 22 e 23/10/2024 |
| Amostra | 26 formulários, um por residência, com 61 perguntas em 11 seções, aplicados por um grupo de 30 estudantes de graduação e pós-graduação |
| Geoprocessamento | Coordenadas por GPS portátil e celular (Google Maps), integradas no QGIS; mapas em coordenadas geográficas SIRGAS 2000, Manaus, 2024 |

**Método.** O trabalho teve dois momentos. O primeiro foi o levantamento bibliográfico sobre pesquisa participante, ocupação da Amazônia, conflitos socioterritoriais e as mudanças recentes em Itacoatiara. O segundo foi o campo: entrevistas estruturadas e não estruturadas com a maioria dos moradores, uma reunião com a comunidade, percursos a pé e visitas por estrada e por rio para observar as ocupações recentes por atores privados. O formulário vai de dados gerais e composição familiar a estrutura fundiária, renda, produção agropecuária, serviços e conflitos fundiários, a seção mais longa, com 11 perguntas.

**A comunidade em números** (dos formulários de outubro de 2024, publicados no artigo)

| Tema | Resultado |
| --- | --- |
| Ocupação | Mais de 100 anos, com pelo menos três gerações na mesma terra, e mais de 40 residências |
| Moradores | 51% homens e 49% mulheres, com população predominantemente jovem |
| Entrevistados | 68% mulheres e 32% homens |
| Moradores por casa | Quatro é o mais comum (29%), seguido de três (21%); nenhuma casa tem um só morador |
| Tamanho do lote | 10 × 30 m em 42% dos casos; 17% não souberam informar |
| Como tiveram acesso ao imóvel | Compra 38%, herança 23%, ocupação 23% e doação 15% |
| Ida à escola, na seca | 43% a pé e 33% de moto particular; todos estudam na sede do município, e na cheia a saída é de rabeta |
| Conflito pela terra | 80% dizem que existe, e muitos não sabem apontar com quem |

- **Vizinhança:** a comunidade faz divisa com o Quilombo Sagrado Coração de Jesus do Lago de Serpa, com cerca de 124 famílias, em fase final de reconhecimento pelo INCRA.
- **Sustento:** pesca no rio Amazonas e cultivo na várzea, para consumo e para a venda em feiras e mercados da cidade. O relatório de 2024 registra 10 famílias na pesca e a banana como principal produto, com 13 propriedades que cultivam e 7 que vendem.
- **Energia:** a rede da concessionária nunca chegou. Os moradores improvisaram a ligação, com fios baixos, oscilações, perda de eletrodomésticos e risco de acidentes.
- **Água e acesso:** a água encanada vem da cidade, mas falta com frequência. Na seca, o acesso é um caminho sem pavimento pela várzea, com uma ponte de madeira; na cheia, só de barco.

**As tensões territoriais, o achado central.** O artigo identifica três tipos de pressão:

1. **Especulação imobiliária e fundiária:** empresas do mercado imobiliário e de serviços, como estaleiros, anunciaram empreendimentos nas proximidades.
2. **Medições e versões de venda das terras:** pessoas de fora estiveram na comunidade com equipamentos de topografia, e circulam versões de que a área teria sido comprada por uma empresa do setor portuário, o que deixou os moradores inseguros.
3. **Estruturas portuárias:** as ondas dos empurradores e rebocadores alagam canoas e prejudicam a pesca, e a Área de Segurança Portuária (Lei nº 12.815/2013 e normas da ANTAQ) permite restringir a navegação no entorno.

Antes disso, na primeira década dos anos 2000, a prefeitura transformou o território rural no bairro Centenário, sem levar os serviços urbanos correspondentes. Segundo o relatório de 2024, os moradores passaram a pagar IPTU no lugar do ITR. O artigo lê esse conjunto como **injustiça espacial**, trata as normas impostas pelos portos como **regulação híbrida do território** (conceito de Antas Junior) e descreve a passagem do padrão rio–várzea–floresta para um modelo rio–porto–rodovia.

**A proposta.** A posse não está regularizada, e a várzea é terra pública da União. O artigo compara três caminhos e recomenda a Concessão de Direito Real de Uso (CDRU) coletiva, que protege também as áreas de uso comum, evita dividir o território e pode reduzir a pressão sobre a comunidade e sobre o quilombo vizinho. Qualquer alternativa deve ser construída em diálogo com os moradores.

| Critério | CDRU coletiva | CDRU individual | Usucapião |
| --- | --- | --- | --- |
| Propriedade final | Continua pública | Continua pública | Passa ao possuidor |
| Tempo de regularização | Mais rápido | Pode levar mais tempo: são vários processos individuais | Pode ser longo, se for à Justiça |
| Custo para a comunidade | Em geral mais baixo | Em geral mais baixo | Pode ser alto (processo judicial ou extrajudicial) |
| Áreas de uso comum (margem do rio, ponte, acessos) | Entram na gestão coletiva | Ficam fora da gestão comunitária | Só entram os terrenos delimitados |
| Viabilidade | Sim, e mantém o território inteiro | Sim, mas pode dividir o território | Não se aplica: terra pública inalienável e imprescritível |

**Do relatório para o artigo.** O artigo acrescentou a base teórica e a análise quantitativa do perfil dos moradores. Ficaram só no relatório o mapa de organização, o croqui manual e o diagnóstico físico do solo da várzea (Gleissolo Háplico de textura franco-siltosa, frágil diante de erosões como as terras caídas), que não é de minha autoria.

**Imagens**

![Mapa de satélite de Itacoatiara com o perímetro urbano em vermelho, o igarapé de Serpa em azul e a comunidade Centenário marcada a oeste da cidade, junto ao rio Amazonas](../public/atividades/03-diagnostico-comunidade-centenario/imagens/01-localizacao-comunidade-centenario.webp)

*Localização da comunidade Centenário em relação à zona urbana de Itacoatiara (AM) e ao rio Amazonas. QGIS, SIRGAS 2000, Manaus, 2024. Publicado no artigo como Figura 03.*

![Mapa em ortofoto da comunidade Centenário, com as casas marcadas uma a uma dos dois lados do igarapé de Serpa e a ponte de acesso em vermelho](../public/atividades/03-diagnostico-comunidade-centenario/imagens/02-organizacao-comunidade-centenario.webp)

*Organização da comunidade Centenário: casas, igarapé de Serpa e ponte de acesso, a partir de coordenadas coletadas em campo. QGIS, SIRGAS 2000, Manaus, 2024.*

![Croqui a lápis da comunidade Centenário em duas páginas de caderno, com o rio Amazonas na base, as casas, o campo de futebol, o bananal e o igarapé de Serpa](../public/atividades/03-diagnostico-comunidade-centenario/imagens/03-croqui-manual-comunidade-centenario.webp)

*Croqui manual da comunidade Centenário, desenhado em campo, 2024.*

![Turma de estudantes e professores, de mochila, caminhando por uma estrada atrás do ônibus branco da UFAM, entre árvores, numa manhã nublada](../public/atividades/03-diagnostico-comunidade-centenario/imagens/04-saida-de-campo-ufam.webp)

*Saída de campo da turma da UFAM, junto ao ônibus da universidade, na manhã de 22/10/2024.*

![Foto de grupo com a equipe da UFAM e moradores da comunidade Centenário, adultos e crianças, em frente a uma casa de madeira sobre palafitas, com redes e plantas na varanda](../public/atividades/03-diagnostico-comunidade-centenario/imagens/05-equipe-e-moradores-comunidade-centenario.webp)

*Equipe da UFAM e moradores da comunidade Centenário em frente a uma casa da comunidade, 23/10/2024.*

O que as peças mostram:

- **Localização:** imagem de satélite com o perímetro da zona urbana de Itacoatiara em vermelho, o igarapé de Serpa em azul, o rio Amazonas ao sul e a comunidade a oeste da cidade, fora do perímetro urbano traçado. Escala gráfica de 0 a 1.500 m e mapa de situação no Amazonas. É o mapa publicado no artigo.
- **Organização da comunidade:** ortofoto de alta resolução com cada casa marcada, o igarapé de Serpa, a ponte de acesso em vermelho e a margem do rio Amazonas, com escala gráfica de 0 a 100 m e mapa de situação no município (Itapiranga, Silves, Autazes e Maués ao redor). É a peça técnica mais forte do conjunto: o mapeamento casa a casa a partir de coleta própria.
- **Croqui:** desenho a lápis feito em campo, em duas páginas de caderno: o rio Amazonas na base, as casas enfileiradas à esquerda, o campo de futebol no centro, o bananal ao norte e o igarapé de Serpa cortando o terreno à direita, com casas do outro lado e a ponte. Ao lado do mapa final, mostra o percurso do trabalho cartográfico, do caderno ao SIG.
- **Fotos de campo:** a saída da turma no ônibus da UFAM (22/10/2024) e a foto do grupo, com a equipe e os moradores diante de uma casa sobre palafitas (23/10/2024). Registram o campo em que coletei as coordenadas e desenhei o croqui.
- Os dois mapas trazem a nota "dados virtuais pressumidos por ortofoto digital", com erro de grafia (veja a seção 10).

> O mapa de organização marca cada casa de uma comunidade em disputa fundiária, e a foto do grupo mostra moradores, entre eles crianças. No bloco abaixo os dois ficaram comentados: só os inclua no site depois de confirmar com os coautores e com a comunidade (veja a seção 10).

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/03-diagnostico-comunidade-centenario.ts</code> (arquivo novo)</summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Diagnóstico socioambiental da comunidade Centenário, Itacoatiara (AM)",
  categoria: "cartografia",
  periodo: "2024–2026",
  atuacao: "participacao",
  papel: "Sou coautor do artigo publicado (3º de 5 autores, DOI 10.46551/rvg26752395202620436) e do relatório da UFAM que deu origem a ele (2º de 10). Coletei coordenadas em campo e produzi os dois mapas e o croqui manual da comunidade.",
  descricao:
    "Pesquisa participativa, feita no curso de Geografia da UFAM, com a comunidade ribeirinha Centenário, em Itacoatiara (AM), que ocupa há mais de um século a margem do rio Amazonas. Virou artigo na Revista Verde Grande, da Unimontes, em 2026. Em 2024, a vazante histórica levou um porto provisório para cerca de 500 metros da comunidade, num quadro de especulação imobiliária, medições de terreno e prejuízo à pesca. Com 26 formulários aplicados em campo, o estudo descreve as condições de vida no lugar e propõe a concessão de direito real de uso coletiva para garantir a posse da terra. Produzi no QGIS o mapa de localização publicado no artigo e o mapa de organização da comunidade, além de um croqui desenhado em campo.",
  imagens: [
    // Capa sugerida no relatorio.md. Descomente só depois de confirmar com os coautores (seção 10).
    // {
    //   src: "/atividades/03-diagnostico-comunidade-centenario/imagens/02-organizacao-comunidade-centenario.webp",
    //   alt: "Mapa em ortofoto da comunidade Centenário, com as casas marcadas uma a uma dos dois lados do igarapé de Serpa e a ponte de acesso em vermelho.",
    //   legenda: "Organização da comunidade Centenário: casas, igarapé de Serpa e ponte de acesso, a partir de coordenadas coletadas em campo.",
    //   width: 2048,
    //   height: 1448,
    // },
    {
      src: "/atividades/03-diagnostico-comunidade-centenario/imagens/01-localizacao-comunidade-centenario.webp",
      alt: "Mapa de satélite de Itacoatiara com o perímetro urbano em vermelho e a comunidade Centenário marcada a oeste da cidade, junto ao rio Amazonas.",
      legenda: "Localização da comunidade Centenário em relação à zona urbana de Itacoatiara (AM) e ao rio Amazonas, publicada no artigo (Figura 03).",
      width: 2048,
      height: 1448,
    },
    {
      src: "/atividades/03-diagnostico-comunidade-centenario/imagens/03-croqui-manual-comunidade-centenario.webp",
      alt: "Croqui a lápis da comunidade Centenário, com o rio Amazonas na base, casas, campo de futebol, bananal e o igarapé de Serpa.",
      legenda: "Croqui manual da comunidade Centenário, desenhado em campo (2024).",
      width: 1678,
      height: 1175,
    },
    {
      src: "/atividades/03-diagnostico-comunidade-centenario/imagens/04-saida-de-campo-ufam.webp",
      alt: "Turma de estudantes e professores, de mochila, caminhando por uma estrada atrás do ônibus da UFAM.",
      legenda: "Saída de campo da turma da UFAM, em 22/10/2024.",
      width: 1600,
      height: 1200,
    },
    // Mostra moradores, entre eles crianças. Descomente só com a autorização da comunidade e dos coautores (seção 10).
    // {
    //   src: "/atividades/03-diagnostico-comunidade-centenario/imagens/05-equipe-e-moradores-comunidade-centenario.webp",
    //   alt: "Foto de grupo com a equipe da UFAM e moradores da comunidade Centenário em frente a uma casa de madeira sobre palafitas.",
    //   legenda: "Equipe da UFAM e moradores da comunidade Centenário, em 23/10/2024.",
    //   width: 1600,
    //   height: 1200,
    // },
  ],
  destaque: true,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 9.3 Diagnóstico e plano de gestão da bacia do São Raimundo, Manaus (AM)

**Categoria:** Cartografia (trabalho acadêmico) · **Período:** 2024 · **Atuação:** Participação

**Tipo:** `Pesquisa acadêmica` `Geoprocessamento` `Sensoriamento remoto` `Análise ambiental` `Cartografia` · **Aplicativos:** `QGIS` `Google Earth` · **Linguagens:** —

> O trabalho não tem versão final publicada. A fonte é um **rascunho** de 23 páginas, sem lista de autores, com trechos por preencher e números que não batem entre si (veja a seção 10). Os números abaixo foram conferidos onde foi possível, e confirmei o principal deles, os 62,7% de APP edificada. Os coautores autorizaram a publicação no portfólio.

**O trabalho.** Trabalho da graduação em Geografia da UFAM, feito em coautoria, "Diagnóstico socioambiental e gestão da bacia hidrográfica do São Raimundo, Manaus/AM", com 23 páginas. A bacia do igarapé do São Raimundo drena uma área inteiramente urbana: cobre cerca de 28,76% da zona urbana de Manaus e 34 bairros (23 inteiros e 11 em parte), e mais de 80% da sua área é ocupada por infraestrutura urbana. O estudo tem cinco frentes:

- caracterização fisiográfica: hierarquia dos canais, elevação, declividade e curvatura do terreno;
- análise do uso e da cobertura do solo de 2011 a 2021, com o MapBiomas;
- uso do solo nas áreas de preservação permanente (APP) dos canais;
- diagnóstico socioeconômico com o Censo 2010: esgoto, coleta de lixo e abastecimento de água por setor censitário;
- enquadramento da qualidade dos 63 canais da bacia na Resolução CONAMA nº 357/2005.

O texto termina com um prognóstico de degradação, caso não haja intervenção, e três propostas: ampliar a coleta de resíduos sólidos nas vias estreitas, fazer educação ambiental e expandir a coleta e o tratamento de esgoto.

**Minha atuação.** Coautoria do trabalho e autoria de quatro mapas no QGIS, com bases do IBGE, da SEMMAS e do MapBiomas: a hierarquia dos canais, o uso e a cobertura do solo em 2011 e em 2021 e o uso do solo nas APPs. Os mapas sustentam a caracterização fisiográfica, a análise de dez anos de uso do solo e o diagnóstico das APPs, que é o achado mais forte do trabalho.

| Campo | Valor |
| --- | --- |
| Tipo | Trabalho da graduação em coautoria: diagnóstico e plano de gestão de bacia hidrográfica (23 páginas, sem versão final publicada) |
| Área de estudo | Bacia do igarapé do São Raimundo, área urbana de Manaus (AM) |
| Recorte | Uso e cobertura do solo de 2011 a 2021; dados sociais do Censo 2010 |
| Fontes | IBGE (Censo 2010 e BDIA), SEMMAS, MapBiomas coleção 6.0 e SRTM/INPE |
| Ferramentas | QGIS, PAR virtual no Google Earth, registro fotográfico em campo e revisão bibliográfica |
| Mapas | 4 de minha autoria, em coordenadas geográficas SIRGAS 2000, 2024 |

**Principais resultados**

- **Fisiografia:** elevação de 7 m a 126 m e relevo muito dissecado. A declividade vai de 0% a 26,52%, com predomínio das vertentes onduladas (48,08 km²) e fortemente onduladas (59,82 km²) sobre as suaves (3,13 km²) e suavemente onduladas (10,69 km²). Geologia da formação Alter do Chão, Latossolos Amarelos e geomorfologia dos Baixos Platôs da Amazônia Centro-Oriental.
- **Uso e cobertura do solo:** a área urbana passa de 79,87% para 82,25% da bacia entre 2011 e 2021 (tabela abaixo). O texto atribui a queda do solo exposto à conclusão das obras do PROSAMIM, o pequeno ganho de floresta à vegetação plantada em praças e áreas de intervenção, e a redução dos campos alagados ao aterramento de corpos d'água.
- **APP:** dos 1.182,57 ha de APP mapeados, 741,05 ha estão edificados (62,7%), 390,98 ha são formação florestal (33,1%) e 50,54 ha são área antropizada (4,3%). A faixa de proteção não é respeitada em quase nenhum canal.
- **Saneamento (Censo 2010):** esgoto pela rede geral em 42,71% dos domicílios e lançado direto no igarapé em 5,06%; coleta pública de lixo em 95,81%, com descarte no igarapé em 0,19%; água da rede geral em 76,30% e de poço em 20,31%.
- **Qualidade dos canais:** dos 63 canais, 76% ficaram na classe 4 da Resolução CONAMA nº 357/2005 (uso restrito a navegação e harmonia paisagística) e 24% na classe 3. O enquadramento foi feito por interpretação com geotecnologias, sem coleta de água em campo.

**Uso e cobertura do solo em 2011 e em 2021** (MapBiomas coleção 6.0; área total de 12.171,08 ha)

| Classe | 2011 (ha) | 2011 (%) | 2021 (ha) | 2021 (%) | Variação (ha) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Área urbana | 9.720,73 | 79,87 | 10.010,69 | 82,25 | +289,96 |
| Floresta | 1.247,14 | 10,25 | 1.497,82 | 12,31 | +250,68 |
| Solo exposto | 833,73 | 6,85 | 233,54 | 1,92 | −600,19 |
| Corpo d'água | 286,11 | 2,35 | 289,86 | 2,38 | +3,75 |
| Formação campestre | 28,48 | 0,23 | 118,64 | 0,97 | +90,16 |
| Campo alagado | 54,90 | 0,45 | 19,46 | 0,16 | −35,44 |
| Savana | 0,00 | 0,00 | 0,89 | 0,01 | +0,89 |
| Outras áreas não vegetadas | 0,00 | 0,00 | 0,18 | 0,00 | +0,18 |

Calculei os percentuais a partir dos hectares. No rascunho, as colunas de percentual de 2011 e de 2021 estão trocadas (veja a seção 10).

**Imagens**

![Mapa da rede de drenagem da bacia do São Raimundo com os canais classificados de 1ª a 4ª ordem sobre o traçado urbano de Manaus](../public/atividades/04-bacia-sao-raimundo/imagens/01-ordem-de-canais-bacia-sao-raimundo.webp)

*Hierarquia dos canais da bacia do São Raimundo, Manaus (AM), por ordem de drenagem. SIRGAS 2000, 2024.*

![Mapa temático da bacia do São Raimundo em 2011, quase todo em vermelho de área urbanizada, com manchas amarelas de solo exposto no centro e fragmentos verdes de floresta](../public/atividades/04-bacia-sao-raimundo/imagens/02-uso-do-solo-2011-bacia-sao-raimundo.webp)

*Uso e cobertura do solo da bacia do São Raimundo em 2011, a partir do MapBiomas coleção 6.0. SIRGAS 2000, 2024.*

![Mapa temático da bacia do São Raimundo em 2021, quase todo em vermelho de área urbana, com fragmentos verdes de floresta dispersos e a faixa azul da foz no rio Negro](../public/atividades/04-bacia-sao-raimundo/imagens/03-uso-do-solo-2021-bacia-sao-raimundo.webp)

*Uso e cobertura do solo da bacia do São Raimundo em 2021, a partir do MapBiomas coleção 6.0. SIRGAS 2000, 2024.*

![Mapa da rede de drenagem da bacia do São Raimundo com as faixas de APP em vermelho para área edificada, verde para formação florestal e amarelo para área antropizada](../public/atividades/04-bacia-sao-raimundo/imagens/04-uso-do-solo-app-bacia-sao-raimundo.webp)

*Uso do solo nas áreas de preservação permanente dos canais da bacia do São Raimundo. SIRGAS 2000, 2024.*

O que os mapas mostram:

- **Ordem de canais:** a rede de drenagem classificada de 1ª a 4ª ordem, com a espessura da linha crescendo com a ordem e cada trecho numerado. O canal principal, de 4ª ordem, corre de nordeste para sudoeste até a foz no rio Negro. Os canais de 1ª ordem são a maioria: cursos pequenos, os mais expostos a aterramento e canalização.
- **Uso do solo em 2011 e em 2021:** a bacia em seis classes em 2011 e em oito em 2021 (formação savânica e outras áreas não florestadas só aparecem em 2021). Vistos em sequência, mostram a principal mudança da década: as manchas amarelas de solo exposto do centro da bacia quase desaparecem, enquanto a área urbana continua dominante. A vegetação que resta está fragmentada, e não contínua ao longo dos canais.
- **Uso do solo das APPs:** a faixa de APP de cada canal em três classes, área edificada (vermelho), formação florestal (verde) e área antropizada (amarelo). O vermelho predomina, sobretudo nos ramos do leste e do nordeste; o verde aparece em trechos do canal principal e dos ramos do oeste e do centro. É o mapa tecnicamente mais elaborado, porque exige gerar a faixa legal sobre a drenagem e cruzá-la com o uso do solo; é a capa sugerida.
- Os quatro mapas trazem "Fonte: IBGE" no bloco de créditos, mas o texto credita a SEMMAS (canais e APP) e o MapBiomas (uso do solo). As legendas de 2011 e de 2021 também usam nomes diferentes para as mesmas classes (veja a seção 10).

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/04-bacia-sao-raimundo.ts</code> (arquivo novo)</summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Diagnóstico e plano de gestão da bacia do São Raimundo, Manaus (AM)",
  categoria: "cartografia",
  periodo: "2024",
  atuacao: "participacao",
  papel: "Fui coautor do trabalho e produzi quatro mapas no QGIS: a hierarquia dos canais, o uso e a cobertura do solo em 2011 e em 2021 e o uso do solo nas áreas de preservação permanente.",
  descricao:
    "Trabalho da graduação em Geografia da UFAM, feito em coautoria, com o diagnóstico socioambiental e o plano de gestão da bacia do igarapé do São Raimundo, que drena uma área inteiramente urbana de Manaus. O estudo combina a fisiografia da bacia, o uso e a cobertura do solo de 2011 a 2021 pelo MapBiomas, dados de saneamento do Censo 2010 e o enquadramento dos 63 canais na resolução do CONAMA. O achado mais forte é que 62,7% das áreas de preservação permanente ao longo dos canais estão edificadas. Os quatro mapas que produzi no QGIS mostram a hierarquia dos canais, a mudança do uso do solo em dez anos e onde se concentra a ocupação das margens.",
  imagens: [
    {
      src: "/atividades/04-bacia-sao-raimundo/imagens/04-uso-do-solo-app-bacia-sao-raimundo.webp",
      alt: "Mapa da rede de drenagem da bacia do São Raimundo com as faixas de APP coloridas em vermelho para área edificada, verde para formação florestal e amarelo para área antropizada.",
      legenda: "Uso do solo nas áreas de preservação permanente dos canais da bacia do São Raimundo.",
      width: 1298,
      height: 921,
    },
    {
      src: "/atividades/04-bacia-sao-raimundo/imagens/01-ordem-de-canais-bacia-sao-raimundo.webp",
      alt: "Mapa da rede de drenagem da bacia do São Raimundo com os canais classificados de 1ª a 4ª ordem, sobre o traçado urbano de Manaus.",
      legenda: "Hierarquia dos canais da bacia do São Raimundo, por ordem de drenagem.",
      width: 1298,
      height: 921,
    },
    {
      src: "/atividades/04-bacia-sao-raimundo/imagens/02-uso-do-solo-2011-bacia-sao-raimundo.webp",
      alt: "Mapa temático da bacia do São Raimundo em 2011, predominantemente vermelho de área urbanizada, com manchas amarelas de solo exposto no centro e fragmentos verdes de floresta.",
      legenda: "Uso e cobertura do solo em 2011, a partir do MapBiomas.",
      width: 1600,
      height: 1131,
    },
    {
      src: "/atividades/04-bacia-sao-raimundo/imagens/03-uso-do-solo-2021-bacia-sao-raimundo.webp",
      alt: "Mapa temático da bacia do São Raimundo em 2021, quase toda em vermelho de área urbana, com fragmentos verdes de floresta dispersos e a faixa azul da foz.",
      legenda: "Uso e cobertura do solo em 2021, a partir do MapBiomas.",
      width: 2048,
      height: 1448,
    },
  ],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

### 9.4 Mapa de localização com evidência de APP — Dom Pedro I, Manaus

**Categoria:** Cartografia (cliente privado) · **Período:** 2025 · **Atuação:** Autoria · **Destaque**

**Tipo:** `Cartografia` `Sensoriamento remoto` `Análise ambiental` · **Aplicativos:** `QGIS` `ArcGIS Pro` · **Linguagens:** —

**O trabalho.** Prancha técnica feita para a Correa's Comércio e Serviços, cliente privado do setor de engenharia, no bairro Dom Pedro I, em Manaus. A finalidade é instruir um processo técnico: mostrar a localização exata do imóvel e a relação dele com a Área de Preservação Permanente (APP) do corpo d'água vizinho. A prancha sobrepõe três perímetros (área de empreendimento, loteamento e APP) à hidrografia, aos logradouros e aos oito vértices do imóvel, com um quadro de coordenadas no formato de memorial descritivo. A base é uma ortofoto de drone de alta resolução, composta sobre a imagem de satélite do entorno. Os vértices foram definidos por processamento remoto sobre essa ortofoto, sem levantamento topográfico em campo, o que reduziu prazo e custo sem perder a legibilidade necessária para uso técnico. A entrega foi uma prancha única em PDF, assinada pelo responsável técnico.

**Minha atuação.** Autoria da elaboração cartográfica, no QGIS e no ArcGIS Pro: definição remota dos vértices sobre a ortofoto, sobreposição dos perímetros e montagem do quadro de coordenadas, azimutes e distâncias. A ortofoto de drone chegou pronta; não fui eu que a processei. A responsabilidade técnica é do engenheiro Luiz Correa Neto (CREA 0412955784, ART AM20250512411).

| Campo | Valor |
| --- | --- |
| Produto | Mapa de localização com evidência de Área de Preservação Permanente, em prancha única |
| Local | Bairro Dom Pedro I, Manaus (AM) |
| Ano | 2025, inferido do número da ART |
| Escala | 1:1.300 |
| Datum | SIRGAS 2000, coordenadas geográficas |
| Base de imagem | Ortofoto de drone sobre o imóvel, composta sobre imagem de satélite do entorno |
| Vértices | 8 (V-1 a V-8), com coordenadas, azimute e distância |
| Entrega | Prancha em PDF, assinada pelo responsável técnico |

**O que a prancha apresenta**

- **Perímetros:** a área de empreendimento em amarelo (o polígono de oito vértices com o galpão e o pátio), o loteamento em vermelho (o lote maior, que se estende para o sul) e a APP em verde hachurado (a faixa de proteção do corpo d'água, que vem do sudeste e alcança a borda sul do imóvel).
- **Demais elementos:** hidrografia em linha tracejada azul, logradouros em laranja (Pedro Teixeira, Dom Pedro I, Doutor Theomário Pinto da Costa, Paxiúbas e Washington Luiz), rosa dos ventos, escala gráfica de 0 a 80 m, grade de coordenadas nas quatro bordas, legenda, logotipo do cliente e bloco de responsabilidade técnica com assinatura.
- **Dois mapas de situação:** a zona urbana de Manaus com os limites dos bairros e o entorno imediato do imóvel, entre os bairros Dom Pedro I, Nova Esperança, Chapada, São Jorge e Alvorada.
- **A leitura da sobreposição** (a confirmar com o responsável técnico): o perímetro amarelo do empreendimento fica ao norte do limite da APP, e os vértices V-3 a V-7 acompanham esse limite; já o perímetro vermelho do loteamento avança para dentro da faixa hachurada.

**Quadro de vértices** (reproduzido da prancha; coordenadas em graus decimais, SIRGAS 2000)

| Segmento | Latitude (Y) | Longitude (X) | Azimute | Distância (m) |
| --- | ---: | ---: | --- | ---: |
| V-1 para V-2 | −3,08845202 | −60,03833130 | 148° 37' 3" | 48,19 |
| V-2 para V-3 | −3,08882312 | −60,03810477 | 244° 14' 4" | 29,37 |
| V-3 para V-4 | −3,08893910 | −60,03834222 | 298° 45' 2" | 28,16 |
| V-4 para V-5 | −3,08881732 | −60,03856444 | 242° 7' 58" | 15,00 |
| V-5 para V-6 | −3,08888102 | −60,03868348 | 331° 3' 18" | 5,97 |
| V-6 para V-7 | −3,08883391 | −60,03870958 | 243° 30' 3" | 6,25 |
| V-7 para V-8 | −3,08885924 | −60,03875980 | 333° 31' 1" | 18,84 |
| V-8 para V-1 | −3,08870707 | −60,03883573 | 63° 27' 28" | 62,82 |

**Conferência do quadro** (cálculo feito para este relatório; não consta da prancha):

- **Perímetro:** a soma das distâncias da tabela dá 214,60 m. Recalculadas a partir das coordenadas, sobre o elipsoide, as distâncias somam 214,41 m. A diferença, de 0,09%, se repete nos lados mais longos e corresponde ao fator de escala da projeção UTM nessa longitude (cerca de 1,0009): as distâncias foram medidas no plano UTM, e a diferença não é erro de fechamento.
- **Azimutes:** os da tabela são, em média, 9'20" maiores que os azimutes verdadeiros calculados das coordenadas. É a convergência meridiana do fuso UTM 20S nessa longitude, de cerca de 9'34". Ou seja, são azimutes de quadrícula, como se espera num memorial descritivo.
- **Área do empreendimento:** cerca de 2.373 m² (0,24 ha). O valor não aparece na prancha; se for útil ao cliente, vale incluí-lo numa próxima versão.
- Conclusão: o quadro é coerente. Distâncias e azimutes foram calculados no mesmo plano UTM, e o polígono fecha.

**Imagens**

![Prancha de mapa de localização sobre ortofoto, com os perímetros do empreendimento, do loteamento e da APP, oito vértices numerados e quadro de coordenadas](../public/atividades/05-mapa-localizacao-app-dom-pedro-i/imagens/01-prancha-mapa-de-localizacao.webp)

*Prancha completa, como entregue ao cliente (escala 1:1.300, SIRGAS 2000). Traz o logotipo do cliente e a assinatura do responsável técnico, por isso fica fora do site.*

![Detalhe em ortofoto de alta resolução do imóvel, com o galpão, o pátio, os oito vértices marcados e a faixa de APP hachurada ao sul](../public/atividades/05-mapa-localizacao-app-dom-pedro-i/imagens/02-detalhe-vertices-e-app.webp)

*Detalhe do imóvel sobre a ortofoto de drone: empreendimento em amarelo, loteamento em vermelho e APP em verde hachurado.*

O recorte de detalhe é a capa sugerida. Ele mostra o que a prancha reduzida esconde: o salto de resolução da ortofoto de drone sobre a imagem de satélite do entorno, que é o argumento técnico do trabalho. Também não tem o logotipo nem a assinatura.

> A prancha não traz o meu nome: o campo "Elaboração cartográfica:" é seguido pelo bloco do responsável técnico. A autoria fica registrada só neste relatório e no portfólio (veja a seção 10).

**O que esta atividade acrescenta.** É a única com cliente privado e entrega assinada por responsável técnico, e a única em escala de lote (1:1.300). Mostra que a mesma base técnica atende da escala estadual à do lote, e acrescenta o uso de uma ortofoto de drone como base, a definição remota de vértices com memorial descritivo e a representação de uma restrição ambiental sobre perímetros fundiários.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/05-mapa-localizacao-app-dom-pedro-i.ts</code> (arquivo novo)</summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Mapa de localização com evidência de APP — Dom Pedro I, Manaus",
  categoria: "cartografia",
  periodo: "2025",
  atuacao: "autoria",
  papel: "Fiz a elaboração cartográfica da prancha sobre uma ortofoto de drone recebida pronta: a definição remota dos vértices, a sobreposição dos perímetros e o quadro de coordenadas, azimutes e distâncias.",
  descricao:
    "Prancha técnica feita para um cliente privado do setor de engenharia, no bairro Dom Pedro I, em Manaus, para mostrar a localização do imóvel e a relação dele com a Área de Preservação Permanente de um corpo d'água vizinho. A prancha sobrepõe os perímetros do empreendimento, do loteamento e da APP a uma ortofoto de drone de alta resolução, composta sobre a imagem de satélite do entorno. Os oito vértices do imóvel foram definidos por processamento remoto sobre a ortofoto, sem levantamento em campo, e aparecem num quadro com coordenadas, azimutes e distâncias. É um mapa de localização e de evidência, e não um georreferenciamento certificado do imóvel.",
  imagens: [
    {
      src: "/atividades/05-mapa-localizacao-app-dom-pedro-i/imagens/02-detalhe-vertices-e-app.webp",
      alt: "Detalhe em ortofoto de alta resolução do imóvel, com o galpão, o pátio, os oito vértices marcados e a faixa de APP hachurada ao sul.",
      legenda: "Detalhe sobre ortofoto de drone: empreendimento em amarelo, loteamento em vermelho e APP em verde hachurado (escala 1:1.300, SIRGAS 2000).",
      width: 1895,
      height: 1438,
    },
  ],
  destaque: true,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

---

### 9.5 Mapeamento de rotas fluviais para a SEMED

**Categoria:** Geoprocessamento (órgão público municipal) · **Período:** 2023 · **Atuação:** Participação (trabalho voluntário)

**Tipo:** `Geoprocessamento` `Coleta de dados` `Cartografia` · **Aplicativos:** `ArcGIS Pro` `GPS portátil` · **Linguagens:** —

**O trabalho.** Mapeamento das rotas dos barcos que levam os alunos, pela rede fluvial, às escolas da Secretaria Municipal de Educação (SEMED) de Manaus. O objetivo era medir as distâncias e o fluxo das rotas e dar base a cálculos como o efeito da cheia e da estiagem, o consumo de gasolina e a demanda de alunos transportados.

**Minha atuação.** Participei como voluntário: rastreei com GPS portátil os trajetos dos barcos do transporte escolar, coletei dados em visitas às escolas municipais e mapeei as rotas no ArcGIS Pro.

| Campo | Valor |
| --- | --- |
| Órgão | Secretaria Municipal de Educação (SEMED), Manaus (AM) |
| Vínculo | Trabalho voluntário |
| Período | 2023; a foto de campo é de 01/06/2023, pelos metadados |
| Local registrado na foto | Escola Municipal Sílvio Romero |
| Ferramentas | GPS portátil no campo e ArcGIS Pro no mapeamento |

**Entregas**

- Mapa das rotas.
- Base das rotas e dos trajetos, com as distâncias.
- Dados coletados em campo.
- Relatório com a descrição das rotas, para os cálculos de cheia e estiagem, gasolina e demanda de alunos.

**Imagens**

![Selfie em frente à Escola Municipal Sílvio Romero, uma casa de madeira branca com cerca de madeira pintada de verde, amarelo e branco, placa da escola e gramado](../public/atividades/09-mapeamento-rotas-fluviais-semed/imagens/01-visita-escola-municipal-silvio-romero.webp)

*Visita à Escola Municipal Sílvio Romero no trabalho de campo do mapeamento de rotas fluviais da SEMED, 01/06/2023.*

A foto foi tirada com a câmera frontal, que inverte a imagem. Na versão web ela foi espelhada, para a placa da escola ficar legível.

**O que esta atividade acrescenta.** Com a foto de 01/06/2023, é o registro datado mais antigo do relatório e a única atividade feita para um órgão municipal. Leva o trabalho de campo para as rotas fluviais, um tema que também atravessa o georreferenciamento das escolas do interior feito na SEDUC.

<details>
<summary>Dados prontos para o sistema — <code>src/content/activities/09-mapeamento-rotas-fluviais-semed.ts</code> (arquivo novo)</summary>

```ts
import type { RascunhoAtividade } from "../types";

const activity = {
  titulo: "Mapeamento de rotas fluviais para a SEMED",
  categoria: "geoprocessamento",
  periodo: "2023",
  atuacao: "participacao",
  papel: "Como voluntário, rastreei com GPS e mapeei no ArcGIS Pro as rotas dos barcos do transporte escolar, com coleta de dados em campo e visita às escolas municipais.",
  descricao:
    "Mapeamento das rotas dos barcos que levam os alunos, pela rede fluvial, às escolas da Secretaria Municipal de Educação (SEMED) de Manaus. O objetivo era medir as distâncias e o fluxo das rotas e dar base a cálculos como o efeito da cheia e da estiagem, o consumo de gasolina e a demanda de alunos transportados. O trabalho entregou o mapa e a base das rotas, os dados de campo e um relatório. A foto registra a visita à Escola Municipal Sílvio Romero, em junho de 2023.",
  imagens: [
    {
      src: "/atividades/09-mapeamento-rotas-fluviais-semed/imagens/01-visita-escola-municipal-silvio-romero.webp",
      alt: "Selfie em frente à Escola Municipal Sílvio Romero, uma casa de madeira com cerca colorida e a placa da escola.",
      legenda: "Visita à Escola Municipal Sílvio Romero no mapeamento de rotas fluviais da SEMED, em 01/06/2023.",
      width: 1600,
      height: 1200,
    },
  ],
  destaque: false,
} satisfies RascunhoAtividade;

export default activity;
```

</details>

---

## 10. Pontos a confirmar antes de alimentar o sistema

Nos blocos acima mantive os valores da documentação (período, atuação, destaque). Nas atividades 25 a 28 segui as sugestões dos `relatorio.md`, com três escolhas por cautela: o mapa de organização da Centenário ficou comentado (item 19), a prancha assinada do Dom Pedro I ficou fora do bloco (item 24) e a bacia do São Raimundo, que não tinha sugestão de destaque, ficou sem destaque por não ter versão final (item 21). Nas atividades 22 a 24, as telas de Contratos usam dados fictícios e o endereço da homologação ficou de fora (item 28). A foto do grupo da Centenário ficou comentada (item 43). Os pontos abaixo pedem uma decisão sua antes de publicar; os que você já respondeu em 17/12/2026 estão marcados como resolvidos.

### Herdados da documentação

1. **14 ou 13 projetos no Relatório GETAG?** O documento de atuação fala em 14, mas lista 3 sistemas, 5 frentes de geoprocessamento e 5 painéis, que somam 13. O site tem os 13.
2. **Item 2.15 — Disponibilização dos Dados.** Inventário dos documentos e planilha das **615 escolas** para os memoriais. A participação não está confirmada. O mapa da atividade 4 soma exatamente 615 escolas, o mesmo universo; se você trabalhou nesse inventário, vale criar a atividade.
3. **Coordenadorias: uma ou duas atividades?** As datas dos mapas indicam entregas diferentes: o *Mapa de coordenadorias SEDUC* é de **29/04/2025** (escolas e sedes sobre os bairros) e a série das CDEs é de **01 e 02/10/2025** (bairros de cada coordenadoria), seguida do mapa regional de 17/11/2025. Isso favorece manter as duas atividades separadas.
4. **Plantas de 2023–2025 e o item 2.13.** As quatro plantas da pasta têm dados vetoriais de **20/05/2025**, ou seja, também são produtos da Produção Cartográfica de 2025. Falta definir o que é continuidade e o que é entrega nova.

### Encontrados nas imagens

5. **Mapa regional fora da pasta.** O arquivo `MAPA_COORDENADORIAS_REGIONAIS.png` ("Coordenadorias Regionais – SEDUC", 17/11/2025) foi apagado de `mapa-de-coordenadorias-seduc/`; a exclusão entrou no commit de 17/12/2026, e o arquivo continua no histórico do git. Ele cabe na atividade *Mapa de coordenadorias de Manaus e coordenadorias regionais*, que hoje só tem os mapas de Manaus. Para recuperá-lo sem desfazer a troca:
   `git show 274832a:public/atividades/mapa-de-coordenadorias-seduc/MAPA_COORDENADORIAS_REGIONAIS.png > public/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/MAPA_COORDENADORIAS_REGIONAIS.png`
   Depois é preciso gerar a versão web e incluí-la no bloco de imagens.
6. **Períodos mais precisos.** Os mapas de coordenadorias (abril e outubro de 2025) e o mapa indígena (novembro de 2025) têm data impressa. Se essas atividades se resumem a essas entregas, o período pode passar de "2023–2025" para "2025". Se começaram antes, mantenha.
7. **BI Plano de Gestão Escolar + R3G.** A captura é da edição **2026**, atualizada em 16/12/2026. O período "2025" pode virar "2025–2026" ou "em andamento".
8. **BI Dados Educacionais.** A captura mostra uma versão web com mapa interativo e **gestão de usuários**, em que você aparece como **gestor de contas**. Se essa versão teve atuação sua além do processamento dos dados, revise a atuação ("apoio"), o papel e o período.
9. **Mapa administrativo 2026.** O mapa credita a produção cartográfica só a você. Vale considerar a atuação "autoria" (hoje "execução") e marcar como destaque.
10. **Cargo nos créditos.** Você aparece como *Técnico em Geoprocessamento* na maioria dos mapas e como *Analista de Geoprocessamento* no mapa indígena (11/11/2025). O mapa regional de 17/11/2025 volta a dizer *Técnico*. Confirme qual usar na página "Sobre".
11. **Correções no modelo das plantas.** As quatro plantas repetem três erros que podem ser corrigidos no modelo para as próximas: "Iformações do Mapa" (falta o "n"), "Coodernada X / Coodernada Y" (por "Coordenada"), e o perímetro com a unidade "m²" (o correto é "m"). O campo "Responsável Técnico" está em branco.
12. **Numeração das plantas.** Os arquivos começam em 04 e seguem o código SIGEAM. As plantas 01 a 03 e as demais podem ser acrescentadas.

### Atividades sem imagem (10)

O site só aceita imagens da pasta da própria atividade. Para reaproveitar uma imagem de outra atividade, copie o arquivo para a pasta certa.

| Atividade | Sugestão de imagem |
| --- | --- |
| Mapa Digital de Escolas SEDUC | Captura da tela pública do mapa, com uma escola selecionada |
| SISPAGE — Painéis de Gestão | Tela de cadastro dos painéis ou de organização por área, sem e-mails nem nomes de usuários |
| Portal GEO | Tela ou mockup do portal com a ficha de uma escola |
| Escolas em Risco Ambiental | Mapa das escolas sobre as áreas de risco da CPRM e da Defesa Civil |
| Atualização de Dados no Servidor — GeoServer | Tela das camadas no GeoServer ou mapa da base de escolas atualizada |
| Produção Cartográfica | Cópia de dois ou três produtos de 2025: uma planta, o mapa indígena e o mapa geral das CDEs |
| Estudos Espaciais | Mapa de cobertura vegetal de uma das três escolas |
| Georreferenciamento e plantas de todas as escolas | Mosaico de plantas ou mapa com todas as escolas georreferenciadas |
| Mapeamento das escolas da capital e do interior | Mapa com os pontos das escolas no estado |
| Criação e gerenciamento do GeoServer | Tela do GeoServer com a lista de camadas |

### Arquivos originais pesados em `public/`

13. Os originais continuam nas pastas e somam cerca de **150 MB**; só o mapa administrativo tem quase 78 MB. Tudo o que está em `public/` é publicado com o site, e o GitHub recusa arquivos acima de 100 MB e alerta acima de 50 MB. As versões web (cerca de 4 MB no total) bastam para o site. Vale guardar os originais fora de `public/`, por exemplo numa pasta fora do repositório.

### Projetos externos (25 a 28)

14. **Arquivos novos e slugs.** As quatro atividades ainda não existem no site: é preciso criar `src/content/activities/<slug>.ts` com o bloco de cada uma. O site exige que as imagens fiquem em `/atividades/<slug>/`, com o slug igual ao nome do arquivo `.ts`. Nos blocos usei o nome das pastas como slug (`02-monografia-mineracao-ouro-humaita`, `03-diagnostico-comunidade-centenario`, `04-bacia-sao-raimundo` e `05-mapa-localizacao-app-dom-pedro-i`), o que passa na validação. Os `relatorio.md` sugerem slugs sem o número (`monografia-mineracao-ouro-humaita`, `diagnostico-socioambiental-centenario` e `mapa-localizacao-app-dom-pedro-i`); para usá-los, renomeie a pasta e troque o começo de cada `src`.
15. **Documentos de referência dentro da pasta pública.** Tudo o que está em `public/` é publicado com o site. Os quatro `relatorio.md` ficariam abertos em `/atividades/0X-…/relatorio.md`, com pendências internas, o nome do cliente e o CREA do responsável técnico. Por decisão sua (17/12/2026), eles ficam nas pastas por enquanto, como parte do mapeamento das atividades internas e externas; tire-os de `public/` antes de publicar o site, por exemplo para `documentacao/referencias/`.
16. **Categoria.** Os quatro trabalhos ficaram em `cartografia`. Para separar os acadêmicos, crie uma categoria nova (por exemplo, `academico`) em `CATEGORIAS`, no arquivo `src/content/types.ts`, e o rótulo correspondente em `categoryLabels`, no arquivo `src/app/page.tsx`. A prancha do Dom Pedro I não é acadêmica e continuaria em `cartografia`.
17. **Largura das imagens.** O guia das pastas recomenda até 1600 px de largura, e 9 das 12 imagens novas passam disso: 7 têm 2048 px, uma tem 1895 px e uma tem 1678 px. Funcionam no site, mas pesam mais; se quiser seguir o guia, gere versões de 1600 px e atualize `width` e `height` nos blocos.
18. **Monografia (atividade 25).** A instituição e o curso estão resolvidos: bacharelado em Geografia da UFAM, concluído em 2024. Faltam o nome de quem orientou e a data da defesa. Confirme também se a monografia pode ser disponibilizada na íntegra (link do repositório ou PDF). A sigla da cooperativa de Humaitá aparece ora como COOPEMFAH, ora como COOPMEDH: confirme antes de citar. O texto tem erros de digitação e trechos repetidos, então qualquer citação literal precisa ser revista, e os mapas não têm numeração final no texto.
19. **Centenário (atividade 26): autorização e sensibilidade.** O artigo é público, com DOI e licença Creative Commons BY-NC-ND: a referência, os resultados e o mapa de localização podem ser citados com crédito aos cinco autores. O croqui, atribuído a você no relatório de 2024, já está no site do currículo. O que segue pendente é o mapa de organização: ele marca cada casa de uma comunidade em disputa fundiária aberta e não saiu no artigo; por isso continua comentado no bloco. Este relatório não cita as empresas mencionadas no artigo.
20. **Centenário (atividade 26): datas e correções.** As datas do campo estão resolvidas: o artigo informa 21 a 24/10/2024, e as fotos, de 22 e 23/10, cabem nesse período (item 43). O relatório de 2024 trazia três versões (22 e 23, 21 a 25 e 26 a 28/10). A nota dos dois mapas diz "pressumidos" (o certo é "presumidos"), e o mapa de localização saiu assim no artigo: corrija se puder gerar os mapas de novo para o site. Se o relatório estiver num repositório da UFAM, vale pôr o link.
21. **Bacia do São Raimundo (atividade 27): situação do texto.** Resolvido: não há versão final, então o relatório apresenta o trabalho como "trabalho da graduação em coautoria", e não como artigo. Os coautores autorizaram a publicação no portfólio. O rascunho continua com falhas, o que impede divulgar o PDF: não tem lista de autores, há três trechos com "xxxxx" na página 8, três chamadas a "Figura X", e a Figura 7 repete a legenda da Figura 5. A atividade segue sem destaque.
22. **Bacia do São Raimundo (atividade 27): números e citações.** A área da bacia aparece como 66,02 km² no texto, mas as classes de declividade somam 121,72 km² e a Tabela 1 soma 12.171,08 ha (121,71 km²); só os dois últimos batem entre si. As colunas de percentual da Tabela 1 estão trocadas entre 2011 e 2021: o texto e o gráfico da Figura 7 confirmam a ordem certa, usada na tabela da seção 9.3. No prognóstico, as classes 3 e 4 são atribuídas à Resolução CONAMA nº 430/2011, que trata de lançamento de efluentes; o enquadramento é da nº 357/2005. Uma norma estadual aparece como "(MANAUS, 2005)" no texto e como AMAZONAS, Decreto nº 28.678/2009, nas referências.
23. **Bacia do São Raimundo (atividade 27): mapas e base legal das APPs.** Os quatro mapas trazem "Fonte: IBGE", mas o texto credita a SEMMAS (canais e APP) e o MapBiomas (uso do solo); o `relatorio.md` fala em três mapas, mas o erro está nos quatro. As legendas de 2011 e de 2021 usam nomes diferentes para as mesmas classes ("Área Urbanizada" e "Área Urbana", "Corpo D'água" e "Corpos D'água"), e a de 2021 escreve "Outras Áreas nao Florestadas", sem til. Segundo o `relatorio.md`, o artigo usa a Lei nº 9.433/1997 para dizer que as APPs não são respeitadas; essa é a lei da Política Nacional de Recursos Hídricos, e as faixas de APP ao longo de cursos d'água são definidas pelo Código Florestal (Lei nº 12.651/2012). Vale conferir a citação. Por fim, decida se os demais mapas do artigo (localização, elevação, declividade, setores censitários e enquadramento dos canais) também são seus: se forem, a sua parte passa a ser a cartografia do trabalho inteiro.
24. **Dom Pedro I (atividade 28): assinatura e cliente.** A prancha completa traz a assinatura manuscrita do responsável técnico e o logotipo do cliente. O bloco usa só o recorte de detalhe, que não tem nenhum dos dois; para usar a prancha inteira no site, peça uma versão sem assinatura e mantenha a assinada no arquivo, fora do site. Resolvido: o mapa pode ser publicado no portfólio, nessa versão sem assinatura. A descrição do bloco não cita o nome do cliente; o modelo de dados do site também não tem campo para cliente.
25. **Dom Pedro I (atividade 28): autoria, precisão e finalidade.** A prancha não traz o seu nome: o campo "Elaboração cartográfica:" é seguido pelo bloco do responsável técnico. Para o portfólio, considere pedir uma linha de crédito numa próxima versão ou uma declaração do cliente. Os vértices foram definidos remotamente, sem levantamento em campo: descreva o produto como mapa de localização e evidência, sem termos que sugiram georreferenciamento certificado. Confirme também o ano (2025, inferido da ART AM20250512411), a leitura de que o loteamento avança sobre a APP e o empreendimento não, e a finalidade formal do mapa (licenciamento, regularização, defesa em processo ou instrução de projeto).

### Migração para a web (22 a 24)

26. **Arquivos novos.** As três atividades ainda não existem no site. É preciso criar `src/content/activities/<slug>.ts` com o bloco de cada uma: `06-paineis-politicas-educacionais`, `07-padrao-minimo-ambientes-escolares` e `08-gestao-de-contratos-detin`, iguais ao nome das pastas. Na atividade 10 (Avaliação Contínua), o bloco mudou só no `papel`, que agora cita a migração para a web.
27. **ProjectFlow desalinhado com a situação real.** O ProjectFlow marca a Recomposição e a Escola das Adolescências como "Concluído" (100%) e "No ar". As versões web, porém, estão em desenvolvimento, e o Power BI continua sendo o oficial. A Avaliação Contínua aparece como "Não iniciado" (0%), embora a migração já esteja em andamento. No Padrão Mínimo, o README do repositório ainda diz "Fase 0 (ambiente) pronta", enquanto o ProjectFlow mostra 82%. Vale alinhar os três registros.
28. **Dados fictícios e endereços.** As telas de Contratos e a do modelo SEDUC do Padrão Mínimo têm dados fictícios, e as legendas avisam. Em Contratos, mantenha as telas com dados fictícios mesmo depois da produção, porque os dados reais têm empresas, valores e nomes de fiscais. No Padrão Mínimo, quando o site estiver pronto, vale trocar a tela do modelo SEDUC por uma captura com dados reais (as do protótipo de 18/11 já são reais). O endereço da homologação de Contratos não aparece no relatório nem no bloco. O da central de painéis (8.1) aparece só no texto do relatório: se ela não deve circular antes da validação, tire-o também.
29. **Sem imagem do sistema antigo de Contratos.** Não há captura da tela em Apps Script. Para mostrar o "antes", como na atividade 23, capture uma tela com dados de teste.
30. **Capturas repetidas na pasta 06.** A pasta tem duas rodadas de captura. As quatro de 958 px são da rodada anterior, repetem números de outras e duas delas usam o número 07: `03-recomposicao-progressao-indicadores`, `06-adolescencias-nivel-por-coordenadoria`, `07-adolescencias-clubes` e `08-avaliacoes-continuas-power-bi-antes`. A `07-avaliacoes-continuas-power-bi-antes`, de 1527 px, mostra o mesmo painel da seção 6.2. Nenhuma delas está no relatório nem no bloco: vale apagá-las ou tirá-las de `public/`.
31. **Captura do README do Padrão Mínimo.** O arquivo `07-padrao-minimo-ambientes-escolares/imagens/01-repositorio-readme.webp` mostra só o texto do repositório, não o painel, e traz um caminho de pasta do computador. Ficou fora do relatório e do bloco: vale apagá-lo.
32. **Anotações das pastas 06 a 08.** Os três `imagens.md` foram escritos antes destas imagens: o do 08 ainda diz que não há imagem, e o do 07, que falta a captura do painel. Eles também citam a conta do repositório e quem aparece como responsável no ProjectFlow, informações que este relatório não usa. Por decisão sua (17/12/2026), ficam nas pastas por enquanto, como parte do mapeamento; antes de publicar o site, mova-os para `documentacao/` ou apague-os.

### Separação e tags (todas as atividades)

33. **Programas de SIG da SEDUC.** Resolvido: os mapas e as bases da SEDUC foram feitos no QGIS, com uma exceção: no mapeamento das escolas da capital e do interior (15), usei Google Earth, ArcGIS Pro, PostgreSQL e GeoServer. Na atividade 14, a ferramenta usada para localizar e conferir as escolas foi o `Google Earth Engine`, que substitui o `Google Maps`. Na atividade 26, a tag `Google Maps` fica, porque o artigo publicado cita o aplicativo na coleta de coordenadas por celular.
34. **SQL no GeoServer.** Nas atividades 6 e 16, as tags `PostgreSQL`, `PostGIS` e `SQL` vêm do currículo ("armazenamento e consulta de bases cartográficas no PostgreSQL com PostGIS"). Confirme se a base do GeoServer está mesmo num banco PostGIS e se você escreveu consultas SQL nela.
35. **DAX e Power Query nos painéis do Power BI.** Nas atividades 12 e 13, as medidas DAX e o Power Query estão documentados no inventário do `.pbix` feito para a migração. Nas atividades 10 e 11, `DAX` e `Power Query (M)` foram atribuídos por serem painéis do Power BI: confirme. Na atividade 10, a tag `Desenvolvimento web` se refere à migração em andamento.
36. **BI Dados Educacionais (atividade 9).** Resolvido: Power BI, com Power Query, DAX, Python e SQL.
37. **Sensoriamento remoto nos Estudos Espaciais (atividade 8).** O relatório fala em "levantamento detalhado da vegetação", sem dizer o método. A tag supõe análise de imagens: confirme.
38. **SIG dos trabalhos externos.** Resolvido: QGIS na monografia (25), na Centenário (26) e na bacia do São Raimundo (27); QGIS e ArcGIS Pro no Dom Pedro I (28); ArcGIS Pro na SEMED (29). A ortofoto do Dom Pedro I chegou pronta, e o relatório deixou de dizer que você a processou.
39. **O site ainda não tem tags nem origem.** O modelo de dados (`src/content/types.ts`) não tem campo para tags nem para separar interno e externo, e por isso os blocos "Dados prontos para o sistema" não mudaram. Para levar a separação e as tags ao site, seria preciso criar os campos (por exemplo, `origem: "interno" | "externo"` e `tags: { tipo, aplicativos, linguagens }`), os filtros e a validação.

### Fotos de campo e SEMED (atividades 26 e 29)

40. **SEMED (atividade 29): dados da atividade.** Resolvido o objetivo, a sua tarefa, os programas e as entregas. Na pasta ainda há só a foto: se você tiver o mapa das rotas, ele é a melhor imagem para o site. O mês de início e o de fim, em 2023, não estão registrados.
41. **SEMED (atividade 29): vínculo.** Resolvido: trabalho voluntário, em 2023. O município, Manaus, vem dos dados do currículo.
42. **SEMED (atividade 29): a foto.** É uma selfie, espelhada na versão web para a placa ficar legível. Duas pessoas aparecem ao fundo, de longe: uma funcionária da escola e uma pessoa na janela. Para o site, considere um recorte ou outra foto do campo, se preferir não mostrar terceiros.
43. **Centenário (atividade 26): fotos de campo.** A foto do grupo mostra moradores da comunidade, entre eles crianças, ao lado da equipe da UFAM, numa comunidade em disputa fundiária. No relatório ela entra como registro do campo; no bloco do site ficou comentada, como o mapa de organização (item 19): só a publique com a autorização da comunidade e dos coautores. A foto da saída de campo, tirada de costas, não identifica ninguém e entrou no bloco, com a sua confirmação. Pelos metadados, as fotos são de 22/10/2024 (saída) e 23/10/2024 (grupo), dentro do período de campo informado no artigo (item 20). As versões web foram geradas sem os metadados, porque a foto do grupo trazia a localização GPS.

### Artigo da Centenário (atividade 26)

44. **Erros no artigo publicado.** Vale avisar os coautores e avaliar um pedido de errata à revista:
    - as *keywords* em inglês são de outro trabalho ("Health management. Networked health. Territorialization."), o que atrapalha a indexação;
    - o título em espanhol repete "la comunidad";
    - a página 15 põe a comunidade na margem direita do rio Amazonas, mas a página 12 e o mapa indicam a margem esquerda;
    - os sinais das faixas extremas estão trocados na Tabela 01 ("≥ 1970" e "≤ 2020"), na Figura 06 ("≥17" e "≤68") e na Figura 09 ("≤70");
    - a legenda da Figura 09, que é a pirâmide etária, repete a da Figura 08;
    - os percentuais das Figuras 06, 07 e 08 parecem calculados sobre 28 respostas, e não sobre os 26 formulários citados no texto.
45. **Figura 02 do artigo.** O croqui esquemático das tensões territoriais é creditado a "os autores". Se foi você quem fez, vale acrescentá-lo às imagens e à sua atuação; este relatório não o atribui a você.
46. **Pasta `centenario-atualizado`.** As três imagens são cópias idênticas das que já estão em `03-diagnostico-comunidade-centenario`. O `relatorio.md` foi escrito a partir da versão anônima enviada para avaliação e ficou desatualizado: fala em três autores, em artigo submetido e em artigo sem mapa. Os dados da seção 9.2 vêm do artigo publicado. Como tudo em `public/` vai para o site, vale apagar a pasta ou movê-la para `documentacao/`, junto com os outros `relatorio.md` (item 15).

---

## 11. Como alimentar o sistema

1. Decida os pontos da seção 10 que mudam período, atuação ou destaque.
2. Nas atividades 1 a 21, abra `src/content/activities/<slug>.ts` e substitua o conteúdo pelo bloco **"Dados prontos para o sistema"** da atividade, ajustando o que tiver decidido. Nas atividades 22 a 29 (as três migrações e os cinco projetos externos), crie o arquivo com o nome indicado no bloco e cole o conteúdo; a lista de atividades do site é gerada de novo a cada `npm run dev` ou `npm run build`.
3. As imagens dos blocos já estão nas pastas em versão web (`.webp`) com as dimensões reais declaradas: 1600 px de largura nas atividades 1 a 21, de 390 a 1600 px nas atividades 22 a 24 e de 1298 a 2048 px nas atividades 25 a 29. A partir da 22, as imagens ficam na subpasta `imagens/`. Os originais não precisam ser referenciados.
4. As tags e a separação entre internos e externos ainda não vão para o site: veja o item 39 da seção 10.
5. Rode `npm run build` (ou `npm run dev`). A validação interrompe o build se faltar um campo, se a categoria ou a atuação não existir, se a descrição não tiver de 2 a 5 frases ou se uma imagem estiver fora da pasta da atividade.
6. Atenção ao escrever descrições novas: a validação conta frases pelos pontos finais, então números com ponto (como "1.412", "1:1.300" ou "coleção 6.0"), DOIs (por isso o da atividade 26 está no `papel`), abreviações com ponto (como "Eng.") ou nomes com ponto (como "Next.js" ou ".pbix") contam como frases a mais. Nos blocos deste relatório, números com ponto ficaram só nas legendas, que não passam por essa contagem.

---

## Anexo A. Inventário das imagens

| Atividade (pasta) | Arquivo original | Dimensões originais | Tamanho original | Versão web | Dimensões web | Tamanho web |
| --- | --- | --- | ---: | --- | --- | ---: |
| bi-acompanhamento-avaliacao-continua | Capturar.PNG | 1665 × 950 | 182 KB | painel-avaliacao-continua.webp | 1600 × 913 | 128 KB |
| bi-dados-educacionais | Capturar.PNG | 1884 × 925 | 2,1 MB | painel-dados-educacionais.webp | 1600 × 786 | 226 KB |
| bi-monitoramento-pacto-recomposicao | Capturar.PNG | 1664 × 948 | 256 KB | painel-pacto-recomposicao.webp | 1600 × 912 | 147 KB |
| bi-monitoramento-programa-adolescencias | Capturar.PNG | 1662 × 948 | 236 KB | painel-escolas-adolescencias.webp | 1600 × 913 | 145 KB |
| bi-plano-de-gestao-escolar-r3g | Capturar.PNG | 1663 × 950 | 219 KB | painel-plano-gestao-escolar.webp | 1600 × 914 | 118 KB |
| mapa-administrativo-seduc | Mapa_Administrativo_SEDUC_2026.png | 23405 × 16555 | 77,6 MB | mapa-administrativo-seduc-2026.webp | 1600 × 1132 | 363 KB |
| mapa-de-coordenadorias-de-manaus-e-regionais | Mapa_Coordenadorias_Distritais_CDEs.png | 7440 × 5261 | 6,5 MB | mapa-cdes-manaus.webp | 1600 × 1131 | 204 KB |
| mapa-de-coordenadorias-de-manaus-e-regionais | MAPA_CDE_01.png | 7440 × 5261 | 3,5 MB | mapa-cde-01.webp | 1600 × 1131 | 130 KB |
| mapa-de-coordenadorias-de-manaus-e-regionais | MAPA_CDE_02.png | 7440 × 5261 | 4,4 MB | mapa-cde-02.webp | 1600 × 1131 | 152 KB |
| mapa-de-coordenadorias-de-manaus-e-regionais | MAPA_CDE_03.png | 7440 × 5261 | 4,1 MB | mapa-cde-03.webp | 1600 × 1131 | 148 KB |
| mapa-de-coordenadorias-de-manaus-e-regionais | MAPA_CDE_04.png | 5261 × 7440 | 4,9 MB | mapa-cde-04.webp | 1600 × 2263 | 231 KB |
| mapa-de-coordenadorias-de-manaus-e-regionais | MAPA_CDE_05.png | 7440 × 5261 | 5,2 MB | mapa-cde-05.webp | 1600 × 1131 | 163 KB |
| mapa-de-coordenadorias-de-manaus-e-regionais | MAPA_CDE_06.png | 7440 × 5261 | 3,2 MB | mapa-cde-06.webp | 1600 × 1131 | 130 KB |
| mapa-de-coordenadorias-de-manaus-e-regionais | MAPA_CDE_07.png | 7440 × 5261 | 5,0 MB | mapa-cde-07.webp | 1600 × 1131 | 150 KB |
| mapa-de-coordenadorias-seduc | Mapa_Cde_png.png | 9362 × 6622 | 13,5 MB | mapa-coordenadorias-escolas-sedes.webp | 1600 × 1132 | 178 KB |
| mapa-indigena-e-educacao-seduc | MAPA_ESCOLAS_INDIGENAS_ESTADUAL.png | 7021 × 4966 | 8,5 MB | mapa-escolas-indigenas.webp | 1600 × 1132 | 323 KB |
| mapeamento-cdes-e-cres | Mapa_Escolas_e_alunos_por_CDERs_A3.png | 6614 × 4677 | 9,0 MB | mapa-escolas-alunos-coordenadorias-regionais.webp | 1600 × 1131 | 250 KB |
| plantas-de-localizacao-das-escolas | 04_EE_Itacyara_Nogueira_Pinho_pagina_1.jpg | 3309 × 2339 | 776 KB | planta-ee-itacyara-nogueira-pinho.webp | 1600 × 1131 | 236 KB |
| plantas-de-localizacao-das-escolas | 05_EE_Maria_da_Luz_Calderaro_pagina_1.jpg | 3309 × 2339 | 701 KB | planta-ee-maria-da-luz-calderaro.webp | 1600 × 1131 | 205 KB |
| plantas-de-localizacao-das-escolas | 06_EETI_Maria_Rodrigues_Tapajos_pagina_1.jpg | 3309 × 2339 | 732 KB | planta-eeti-maria-rodrigues-tapajos.webp | 1600 × 1131 | 223 KB |
| plantas-de-localizacao-das-escolas | 07_EE_Olga_Falcone_pagina_1.jpg | 3309 × 2339 | 655 KB | planta-ee-olga-falcone.webp | 1600 × 1131 | 175 KB |

As versões web foram geradas em WebP (qualidade 90), com fundo branco e largura máxima de 1600 px, conforme o guia das pastas.

### Imagens das atividades 22 a 24 (migração para a web)

As imagens da pasta 06 já estavam na pasta, capturadas da central publicada. As das pastas 07 e 08 foram geradas para este relatório a partir das telas dos protótipos e das referências de cada projeto (em `D:\repositorio\projetos`), em WebP (qualidade 85) e com no máximo 1600 px de largura. As duas telas de celular foram cortadas na primeira tela.

| Atividade (pasta) | Arquivo | Dimensões | Tamanho | Origem | No bloco do site |
| --- | --- | --- | ---: | --- | --- |
| 06-paineis-politicas-educacionais | `imagens/01-hub-paineis-monitoramento.webp` | 1527 × 789 | 55 KB | Central publicada | Sim |
| 06-paineis-politicas-educacionais | `imagens/02-recomposicao-visao-geral.webp` | 1527 × 789 | 74 KB | Central publicada | Sim (capa) |
| 06-paineis-politicas-educacionais | `imagens/04-recomposicao-tabela-de-escolas.webp` | 1527 × 789 | 99 KB | Central publicada | Sim |
| 06-paineis-politicas-educacionais | `imagens/05-adolescencias-visao-geral.webp` | 1527 × 789 | 78 KB | Central publicada | Sim |
| 06-paineis-politicas-educacionais | `imagens/06-adolescencias-clubes.webp` | 1527 × 789 | 62 KB | Central publicada | Sim |
| 07-padrao-minimo-ambientes-escolares | `imagens/02-power-bi-atual.webp` | 1600 × 915 | 123 KB | `padrao_minimo/docs/referencias/powerbi-visao-geral-2026-02.png` | Sim |
| 07-padrao-minimo-ambientes-escolares | `imagens/03-prototipo-resumo-da-coleta.webp` | 1440 × 1573 | 106 KB | FigCraft, `proposta-v6/png/01 Resumo da coleta.png` | Sim (capa) |
| 07-padrao-minimo-ambientes-escolares | `imagens/04-prototipo-escolas.webp` | 1440 × 1489 | 97 KB | FigCraft, `proposta-v6/png/10 Escolas.png` | Sim |
| 07-padrao-minimo-ambientes-escolares | `imagens/05-prototipo-celular-ambientes.webp` | 390 × 1230 | 37 KB | FigCraft, `proposta-v6/png/18 Celular · Ambientes.png` (sem o rodapé) | Sim |
| 07-padrao-minimo-ambientes-escolares | `imagens/06-modelo-seduc-resumo.webp` | 1440 × 1550 | 142 KB | `modelo-seduc/capturas/geral-resumo.png` (dados fictícios) | Sim |
| 08-gestao-de-contratos-detin | `imagens/01-entrar.webp` | 1440 × 1000 | 34 KB | FigCraft, `png/01 Entrar.png` | Sim |
| 08-gestao-de-contratos-detin | `imagens/02-dashboard-visao-geral.webp` | 1440 × 1180 | 105 KB | FigCraft, `png/06 Visão geral` (dados fictícios) | Sim (capa) |
| 08-gestao-de-contratos-detin | `imagens/03-contrato-com-termos-aditivos.webp` | 1440 × 1816 | 171 KB | FigCraft, `png/15 Contrato aberto com os termos aditivos` (dados fictícios) | Sim |
| 08-gestao-de-contratos-detin | `imagens/04-liquidacoes-e-pagamentos.webp` | 1440 × 1480 | 164 KB | FigCraft, `png/33 Liquidações e pagamentos` (dados fictícios) | Sim |
| 08-gestao-de-contratos-detin | `imagens/05-celular-dashboard.webp` | 390 × 844 | 20 KB | FigCraft, `png/64 Celular · Visão geral` (primeira tela, dados fictícios) | Sim |

As 15 imagens somam cerca de 1,3 MB. Ficaram fora do relatório as capturas repetidas da pasta 06 (item 30) e a do README do Padrão Mínimo (item 31).

### Imagens das atividades 25 a 29 (projetos externos)

Os mapas e o croqui chegaram prontos, em WebP, e não têm originais nas pastas. As três fotos de campo (atividades 26 e 29) chegaram em JPEG, tiradas com celular, e foram convertidas para WebP (qualidade 85, 1600 px de largura), sem os metadados; a selfie da SEMED foi espelhada. Os originais das fotos também não ficaram nas pastas.

| Atividade (pasta) | Arquivo | Dimensões | Tamanho | No bloco do site |
| --- | --- | --- | ---: | --- |
| 02-monografia-mineracao-ouro-humaita | `imagens/01-ocorrencia-atividade-aurifera-amazonas.webp` | 2048 × 1448 | 254 KB | Sim |
| 02-monografia-mineracao-ouro-humaita | `imagens/02-localizacao-humaita.webp` | 2048 × 1448 | 272 KB | Sim |
| 02-monografia-mineracao-ouro-humaita | `imagens/03-processos-auriferos-2010-2024.webp` | 2048 × 1448 | 261 KB | Sim (capa) |
| 03-diagnostico-comunidade-centenario | `imagens/01-localizacao-comunidade-centenario.webp` | 2048 × 1448 | 579 KB | Sim (capa enquanto o mapa de organização estiver comentado) |
| 03-diagnostico-comunidade-centenario | `imagens/02-organizacao-comunidade-centenario.webp` | 2048 × 1448 | 696 KB | Comentada (item 19) |
| 03-diagnostico-comunidade-centenario | `imagens/03-croqui-manual-comunidade-centenario.webp` | 1678 × 1175 | 345 KB | Sim |
| 03-diagnostico-comunidade-centenario | `imagens/04-saida-de-campo-ufam.webp` | 1600 × 1200 | 428 KB | Sim |
| 03-diagnostico-comunidade-centenario | `imagens/05-equipe-e-moradores-comunidade-centenario.webp` | 1600 × 1200 | 460 KB | Comentada (item 43) |
| 04-bacia-sao-raimundo | `imagens/01-ordem-de-canais-bacia-sao-raimundo.webp` | 1298 × 921 | 130 KB | Sim |
| 04-bacia-sao-raimundo | `imagens/02-uso-do-solo-2011-bacia-sao-raimundo.webp` | 1600 × 1131 | 140 KB | Sim |
| 04-bacia-sao-raimundo | `imagens/03-uso-do-solo-2021-bacia-sao-raimundo.webp` | 2048 × 1448 | 196 KB | Sim |
| 04-bacia-sao-raimundo | `imagens/04-uso-do-solo-app-bacia-sao-raimundo.webp` | 1298 × 921 | 128 KB | Sim (capa) |
| 05-mapa-localizacao-app-dom-pedro-i | `imagens/01-prancha-mapa-de-localizacao.webp` | 2048 × 1447 | 680 KB | Não: tem assinatura e logotipo (item 24) |
| 05-mapa-localizacao-app-dom-pedro-i | `imagens/02-detalhe-vertices-e-app.webp` | 1895 × 1438 | 450 KB | Sim (capa) |
| 09-mapeamento-rotas-fluviais-semed | `imagens/01-visita-escola-municipal-silvio-romero.webp` | 1600 × 1200 | 431 KB | Sim (capa) |

As 15 imagens somam cerca de 5,3 MB. O mapa `01-localizacao-comunidade-centenario.webp` é o mesmo publicado no artigo como Figura 03.
