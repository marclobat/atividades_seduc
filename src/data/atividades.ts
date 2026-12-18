/**
 * As atividades que Márcio Lobato fez na SEDUC-AM (GETAG/DETIN), desde que entrou, em 2023.
 * O site é um relatório numa página só: cada atividade é um bloco com a âncora
 * #<slug>. A ordem desta lista é a ordem do relatório e o número da atividade
 * (01, 02…). As atividades de uma frente ficam juntas.
 *
 * Fontes: documentacao/INVENTARIO.md (18/12/2026), o RELATORIO_DE_ATIVIDADES.md,
 * o Relatório GETAG 2025 e as folhas do currículo (curriculo_marcio_lobato,
 * src/data/projetos.ts), que já trazem as respostas do Márcio de 17/12/2026.
 * Só entram trabalhos da SEDUC-AM: nada acadêmico, pessoal ou de clientes.
 *
 * Regras de conteúdo:
 * - Sem número interno dos painéis nem do mapa administrativo, sem nomes de
 *   chefias e colegas ("com a equipe de geoprocessamento"), sem endereço de
 *   homologação ou de validação.
 * - Prints de painéis e sistemas só com dados fictícios: `ficticia: true` põe o
 *   aviso "Dados fictícios" embaixo da figura. Nos mapas, o quadro de créditos
 *   fica desfocado, menos o nome do Márcio (imagens tratadas do currículo).
 * - Primeira pessoa no que é dele ("fiz", "testei", "conferi").
 * - Texto entre colchetes, "[assim]", é pendente: aparece destacado em
 *   desenvolvimento e some no build de produção. Use colchetes só num campo
 *   inteiro, num item de lista ou numa ferramenta, nunca no meio de um parágrafo.
 *
 * Adicionar uma atividade: acrescente um objeto a `lista`, no lugar em que ela
 * deve aparecer, e ponha as imagens em public/atividades/<slug>/.
 */

import { estaPendente } from "../lib/pendentes";

/** As quatro frentes de trabalho. */
export type FrenteId = "base" | "mapas" | "paineis" | "sistemas";

export interface Frente {
  id: FrenteId;
  nome: string;
  /** Uma frase, na abertura da frente no relatório. */
  descricao: string;
}

export const frentes: Frente[] = [
  {
    id: "base",
    nome: "Base geográfica das escolas",
    descricao:
      "A localização e os dados físicos de cada escola, guardados no GeoServer, que alimentam mapas, plantas e sistemas.",
  },
  {
    id: "mapas",
    nome: "Mapas e plantas",
    descricao: "A cartografia oficial da Secretaria, do mapa do estado à planta de cada escola.",
  },
  {
    id: "paineis",
    nome: "Painéis de gestão",
    descricao:
      "Painéis que as áreas usam para acompanhar programas e planos, e as versões web que estão substituindo os do Power BI.",
  },
  {
    id: "sistemas",
    nome: "Sistemas",
    descricao: "Sistemas que desenvolvo, mantenho ou abasteço com dados.",
  },
];

export type Situacao = "Entregue" | "Em uso" | "Em andamento" | "Em desenvolvimento" | "Em homologação";

export type Atuacao = "Autoria" | "Execução" | "Participação" | "Manutenção" | "Apoio";

/** O que cada atuação quer dizer, na legenda do índice. Primeira pessoa; aprovado pelo Márcio em 18/12/2026. */
export const SIGNIFICADO_DA_ATUACAO: Record<Atuacao, string> = {
  Autoria: "criei o painel ou o sistema e respondo por ele",
  Execução: "fiz o trabalho, do começo ao fim, a pedido da gerência",
  Participação: "trabalhei numa parte, com a equipe da GETAG",
  Manutenção: "mantenho e atualizo o que outra pessoa criou",
  Apoio: "ajudei numa parte, como o tratamento dos dados",
};

/** Situações das atividades que seguem em 2027. */
export const SITUACOES_EM_CURSO: Situacao[] = ["Em andamento", "Em desenvolvimento", "Em homologação"];

/**
 * Créditos de uma imagem, na segunda linha da legenda. Só o que está no
 * material do Márcio.
 */
export interface Creditos {
  /** De onde vêm os dados ou a imagem de base. */
  fonte?: string;
  /** Escala impressa no mapa ("1:5.000.000"). */
  escala?: string;
  /** Sistema de referência impresso no mapa ("SIRGAS 2000"). */
  datum?: string;
  /** Data do mapa ou da tela. */
  data?: string;
  /** Quem fez o mapa, o painel ou a tela. */
  autoria?: string;
}

export interface ImagemAtividade extends Creditos {
  /** Caminho servido: /atividades/<slug>/<arquivo>.webp */
  src: string;
  largura: number;
  altura: number;
  /** Descreve a imagem para quem não a vê. */
  alt: string;
  /** O que a imagem mostra, sem fonte nem data (essas vão nos créditos). */
  legenda: string;
  /** Print de painel ou sistema com dados fictícios: a figura mostra o aviso. */
  ficticia?: true;
}

export interface Atividade {
  slug: string;
  titulo: string;
  frente: FrenteId;
  /** Uma frase sobre o valor da entrega, logo abaixo do título. */
  resumo: string;
  /** "2025", "2023–2025", "2025–2026". */
  periodo: string;
  situacao: Situacao;
  atuacao: Atuacao;
  /** Item do Relatório Anual GETAG 2025 ("2.23"). */
  itemRelatorio?: string;
  /** Setor que usa ou pediu o trabalho. */
  setor?: string;
  /** O que é (duas a quatro frases). */
  descricao: string;
  /** O que eu fiz, em primeira pessoa. */
  papel: string;
  entregas: string[];
  ferramentas: string[];
  /** A primeira imagem é a Fig. 01. Sem imagens, a página mostra o mapa do Amazonas. */
  imagens?: ImagemAtividade[];
  /** Créditos comuns às imagens; cada imagem pode trocar um campo. */
  creditos?: Creditos;
  /** Slugs de outras atividades ligadas a esta. */
  relacionadas?: string[];
  /** O que segue em 2027 ("O que segue", no bloco da atividade). Só nas atividades em curso. */
  continuidade?: string;
  /** Enquadramento da miniatura no quadro de articulação: 0 = topo, 50 = centro (padrão), 100 = base. */
  focoCapa?: number;
}

const img = (
  slug: string,
  arquivo: string,
  largura: number,
  altura: number,
  alt: string,
  legenda: string,
  creditos: Creditos = {},
): ImagemAtividade => ({ src: `/atividades/${slug}/${arquivo}`, largura, altura, alt, legenda, ...creditos });

/** Print de painel ou sistema da SEDUC, publicado com dados fictícios. */
const ficticia = (...dados: Parameters<typeof img>): ImagemAtividade => ({ ...img(...dados), ficticia: true });

const lista: Atividade[] = [
  // ---------- Base geográfica das escolas ----------
  {
    slug: "georreferenciamento-das-escolas",
    titulo: "Georreferenciamento e plantas de todas as escolas da SEDUC",
    frente: "base",
    resumo:
      "A localização conferida de cada escola estadual, uma a uma, que hoje sustenta a base do GeoServer, as plantas e o Portal GEO.",
    periodo: "2023–2025",
    situacao: "Entregue",
    atuacao: "Execução",
    descricao:
      "Foi o projeto mais extenso do período: localizar com precisão cada escola da rede estadual e desenhar o seu lote. As coordenadas formam a base de escolas do GeoServer, de onde saem os mapas da Secretaria, e as plantas de cada unidade foram publicadas no Portal GEO.",
    papel:
      "Georreferenciei as escolas da SEDUC, uma a uma, e fiz as plantas de cada unidade no modelo usado pelo Portal GEO.",
    entregas: [
      "Coordenadas de todas as escolas, na base do GeoServer",
      "Plantas de cada escola, no padrão das plantas de localização",
      "[Quantas escolas georreferenciadas e quantas plantas feitas]",
    ],
    ferramentas: ["QGIS", "Google Earth Engine", "GeoServer"],
    relacionadas: ["plantas-de-localizacao-das-escolas", "mapeamento-das-escolas-do-amazonas", "portal-geo"],
  },
  {
    slug: "mapeamento-das-escolas-do-amazonas",
    titulo: "Mapeamento e georreferenciamento das escolas da capital e do interior",
    frente: "base",
    resumo: "As escolas de Manaus e dos municípios do interior numa base única de coordenadas.",
    periodo: "2023–2025",
    situacao: "Entregue",
    atuacao: "Execução",
    descricao:
      "O trabalho identificou e georreferenciou as unidades escolares estaduais em Manaus e nos municípios do interior do Amazonas. As coordenadas ampliaram a cobertura espacial da base de escolas, guardada no banco de dados e publicada no GeoServer.",
    papel:
      "Executei o mapeamento: conferi a localização de cada escola no Google Earth, tratei as coordenadas no ArcGIS Pro, montei a base no PostgreSQL e a publiquei no GeoServer.",
    entregas: ["Coordenadas das escolas de Manaus e do interior", "Base de escolas que alimenta o GeoServer"],
    ferramentas: ["Google Earth", "ArcGIS Pro", "PostgreSQL", "GeoServer"],
    relacionadas: ["georreferenciamento-das-escolas", "geoserver-da-seduc"],
  },
  {
    slug: "geoserver-da-seduc",
    titulo: "Criação e gerenciamento do GeoServer da SEDUC",
    frente: "base",
    resumo: "O servidor geográfico que reúne as camadas usadas nas análises e nos mapas da Secretaria.",
    periodo: "2023–2025",
    situacao: "Em uso",
    atuacao: "Participação",
    descricao:
      "O GeoServer é o servidor geográfico institucional da SEDUC. A atividade incluiu a criação do servidor e o carregamento de dados internos e externos para consulta, análise e produção de mapas. É a mesma base que recebeu, em 2025, a atualização registrada no relatório da gerência.",
    papel:
      "Participei da criação e do gerenciamento do servidor, carregando dados internos e externos para as análises e a produção de mapas.",
    entregas: ["Servidor geográfico institucional", "Camadas internas e externas organizadas para consulta"],
    ferramentas: ["GeoServer", "PostgreSQL", "[PostGIS]", "[SQL]"],
    relacionadas: ["atualizacao-do-geoserver", "mapeamento-das-escolas-do-amazonas"],
  },
  {
    slug: "atualizacao-do-geoserver",
    titulo: "Atualização da base de escolas no GeoServer",
    frente: "base",
    resumo: "Novas coordenadas, localizações inativas e dados territoriais e de infraestrutura das escolas no servidor.",
    periodo: "2025",
    situacao: "Entregue",
    atuacao: "Participação",
    itemRelatorio: "2.12",
    descricao:
      "A atualização incorporou ao servidor geográfico informações estatísticas, territoriais e de infraestrutura das escolas: comunidades do interior, escolas indígenas, limites municipais e administrativos e características físicas das unidades, como dimensões do loteamento, estacionamentos, áreas livres e piscinas. Foi a fonte da produção cartográfica de 2025.",
    papel:
      "Participei da atualização: incluí novas coordenadas, tratei as localizações inativas e carreguei os dados estatísticos, territoriais e de infraestrutura das escolas.",
    entregas: ["Base de escolas atualizada no GeoServer"],
    ferramentas: ["GeoServer", "PostgreSQL", "[PostGIS]", "[SQL]"],
    relacionadas: ["geoserver-da-seduc", "producao-cartografica"],
  },
  {
    slug: "mapeamento-cdes-e-cres",
    titulo: "Mapeamento das coordenadorias distritais e regionais",
    frente: "base",
    resumo: "A localização das coordenadorias da capital e do interior, coletada em campo e reunida em mapa digital.",
    periodo: "2025",
    situacao: "Entregue",
    atuacao: "Participação",
    itemRelatorio: "2.10",
    descricao:
      "O projeto registrou a localização das Coordenadorias Distritais e Regionais de Educação, separando as da capital das que ficam nos municípios do interior. A coleta foi feita por questionário no KoBo Toolbox, e as coordenadas foram reunidas em mapa digital. A base deu origem ao mapa de escolas e alunos por coordenadoria regional.",
    papel:
      "Participei do mapeamento, da coleta no KoBo Toolbox à consolidação das coordenadas em mapa digital.",
    entregas: ["Mapa digital das coordenadorias", "Mapa de escolas e alunos por coordenadoria regional"],
    ferramentas: ["KoBo Toolbox", "QGIS"],
    creditos: { fonte: "Inventário Cartográfico da SEDUC-AM", autoria: "Márcio Lobato" },
    imagens: [
      img(
        "mapeamento-cdes-e-cres",
        "mapa-escolas-alunos-coordenadorias-regionais.webp",
        1600,
        1131,
        "Mapa do Amazonas dividido em dez calhas administrativas coloridas, com o número de alunos matriculados e o total de escolas de cada uma.",
        "Escolas e alunos matriculados por coordenadoria regional.",
        { escala: "1:5.000.000", datum: "SIRGAS 2000", data: "02/04/2025" },
      ),
    ],
    relacionadas: ["coordenadorias-distritais-de-manaus", "mapa-de-coordenadorias-seduc"],
  },
  {
    slug: "escolas-em-risco-ambiental",
    titulo: "Escolas em risco ambiental",
    frente: "base",
    resumo: "As escolas estaduais em áreas sujeitas a inundação, erosão e deslizamento, para orientar prevenção e recursos.",
    periodo: "2025",
    situacao: "Entregue",
    atuacao: "Participação",
    itemRelatorio: "2.11",
    descricao:
      "O projeto identifica os loteamentos de escolas estaduais em áreas suscetíveis a inundações, erosões e deslizamentos de terra. Usa dados da CPRM e o mapeamento de áreas de risco da Defesa Civil do Amazonas, organizados com as informações geográficas das escolas. O resultado classifica o tipo de risco de cada unidade e foi consolidado em relatório para a Secretaria.",
    papel:
      "Participei do cruzamento da base de escolas com os dados de risco da CPRM e da Defesa Civil do Amazonas.",
    entregas: ["Escolas classificadas pelo tipo de risco", "Relatório para a Secretaria"],
    ferramentas: ["QGIS"],
    relacionadas: ["atualizacao-do-geoserver"],
  },
  {
    slug: "estudos-espaciais",
    titulo: "Cobertura vegetal e áreas verdes de três escolas",
    frente: "base",
    resumo: "Levantamento da vegetação de três escolas, integrado ao banco geoespacial da Secretaria.",
    periodo: "2025",
    situacao: "Entregue",
    atuacao: "Participação",
    itemRelatorio: "2.14",
    descricao:
      "O estudo levantou em detalhe a vegetação e as áreas verdes de três escolas da rede estadual. Os registros foram validados e integrados ao GeoServer. O resultado aponta espaços com potencial de limpeza ou de proteção e apoia as decisões de uso do solo e de melhoria da infraestrutura das escolas.",
    papel:
      "Com a equipe, analisei a cobertura vegetal e as áreas verdes das três escolas e integrei os registros ao GeoServer.",
    entregas: ["Levantamento da cobertura vegetal de três escolas", "Registros integrados ao GeoServer"],
    ferramentas: ["QGIS", "GeoServer", "[Sensoriamento remoto]"],
    relacionadas: ["geoserver-da-seduc"],
  },

  // ---------- Mapas e plantas ----------
  {
    slug: "plantas-de-localizacao-das-escolas",
    titulo: "Plantas de localização das escolas",
    frente: "mapas",
    resumo:
      "Escola por escola: lote, vértices, área e perímetro sobre imagem de satélite, no padrão publicado no Portal GEO.",
    periodo: "2023–2025",
    situacao: "Entregue",
    atuacao: "Execução",
    descricao:
      "Cada planta mostra o loteamento da escola sobre imagem de satélite, em escala 1:500, com os vértices numerados e a tabela de coordenadas UTM, azimutes e distâncias, e um quadro com código SIGEAM, endereço, coordenadoria, área total, perímetro e áreas edificada e não edificada. As plantas usam SIRGAS 2000 / UTM zona 20S e são as que o Portal GEO disponibiliza.",
    papel: "Fiz as plantas de localização das escolas, do desenho do lote à prancha final.",
    entregas: [
      "Plantas de localização em escala 1:500",
      "Vértices, área e perímetro de cada loteamento escolar",
      "Plantas publicadas no Portal GEO",
    ],
    ferramentas: ["QGIS"],
    creditos: { fonte: "imagem de satélite © Google", data: "20/05/2025", autoria: "Márcio Lobato" },
    imagens: [
      img(
        "plantas-de-localizacao-das-escolas",
        "planta-ee-maria-da-luz-calderaro.webp",
        1600,
        1131,
        "Planta de localização da EE Maria da Luz Calderaro, com o loteamento retangular destacado em amarelo sobre imagem de satélite, vértices numerados e quadro de informações da escola.",
        "EE Maria da Luz Calderaro — Redenção, CDE 03, Manaus: lote de 5.010,90 m² com 11 vértices.",
      ),
      img(
        "plantas-de-localizacao-das-escolas",
        "planta-ee-itacyara-nogueira-pinho.webp",
        1600,
        1131,
        "Planta de localização da EE Itacyara Nogueira Pinho, com o loteamento triangular destacado em amarelo sobre imagem de satélite, vértices numerados e quadro de informações da escola.",
        "EE Itacyara Nogueira Pinho — Planalto, CDE 04, Manaus: lote de 2.991,86 m² com 19 vértices.",
      ),
      img(
        "plantas-de-localizacao-das-escolas",
        "planta-eeti-maria-rodrigues-tapajos.webp",
        1600,
        1131,
        "Planta de localização da EETI Maria Rodrigues Tapajós, com o loteamento triangular destacado em amarelo sobre imagem de satélite, vértices numerados e quadro de informações da escola.",
        "EETI Maria Rodrigues Tapajós — Redenção, CDE 03, Manaus: lote de 5.401,21 m² com 8 vértices.",
      ),
      img(
        "plantas-de-localizacao-das-escolas",
        "planta-ee-olga-falcone.webp",
        1600,
        1131,
        "Planta de localização da EE Olga Falcone, com o loteamento retangular destacado em amarelo sobre imagem de satélite, vértices numerados e quadro de informações da escola.",
        "EE Olga Falcone — Da Paz, CDE 03, Manaus: lote de 2.237,81 m² com 10 vértices.",
      ),
    ],
    relacionadas: ["georreferenciamento-das-escolas", "portal-geo", "producao-cartografica"],
  },
  {
    slug: "mapa-administrativo-seduc",
    titulo: "Mapa administrativo da SEDUC-AM 2026",
    frente: "mapas",
    resumo: "A organização da Secretaria no estado inteiro numa prancha só, em que assino a produção cartográfica.",
    periodo: "2026",
    situacao: "Entregue",
    atuacao: "Execução",
    descricao:
      "O mapa apresenta a organização administrativa da SEDUC no Amazonas: municípios coloridos pelas calhas administrativas, sedes municipais, escolas da floresta, aeroportos, portos, rodovias federais e hidrografia. Mapas de detalhe mostram cada calha, e um quadro destaca as coordenadorias distritais e os bairros de Manaus. Foi feito em altíssima resolução, para impressão em grande formato.",
    papel:
      "Fiz o mapa administrativo de 2026; nos créditos impressos, a produção cartográfica é minha. O geoprocessamento, a vetorização e a plotagem foram feitos com a equipe de geoprocessamento da GETAG.",
    entregas: [
      "Prancha do mapa administrativo, edição 2026",
      "Um mapa de detalhe para cada calha administrativa",
      "Quadro das coordenadorias distritais e dos bairros de Manaus",
    ],
    ferramentas: ["QGIS"],
    creditos: {
      fonte: "SEDUC-AM, IBGE, ANA, OpenStreetMap e prefeituras; imagens Google e Esri",
      datum: "SIRGAS 2000",
      autoria: "Márcio Lobato, com a equipe de geoprocessamento da GETAG",
    },
    imagens: [
      img(
        "mapa-administrativo-seduc",
        "mapa-administrativo-seduc-2026.webp",
        1600,
        1132,
        "Mapa Administrativo da SEDUC-AM de 2026, com os municípios do Amazonas coloridos por calha administrativa, mapas de detalhe de cada calha nas bordas e um quadro das coordenadorias e bairros de Manaus.",
        "Mapa administrativo da SEDUC-AM, edição 2026: calhas, municípios e coordenadorias.",
      ),
    ],
    relacionadas: ["coordenadorias-distritais-de-manaus", "mapeamento-cdes-e-cres"],
  },
  {
    slug: "coordenadorias-distritais-de-manaus",
    titulo: "Coordenadorias distritais de Manaus e coordenadorias regionais",
    frente: "mapas",
    resumo: "Um mapa geral e um mapa para cada uma das sete coordenadorias distritais, com os bairros atendidos.",
    periodo: "2025",
    situacao: "Entregue",
    atuacao: "Execução",
    descricao:
      "A série apresenta a divisão administrativa das sete Coordenadorias Distritais de Educação de Manaus, com um mapa geral e um mapa para cada coordenadoria, indicando os bairros atendidos. Uma nota técnica esclarece que a divisão é administrativa e não se confunde com os limites legais dos bairros. O mapa das coordenadorias regionais representa as calhas do interior.",
    papel: "Fiz o mapa geral das sete coordenadorias distritais, um mapa para cada coordenadoria e o mapa regional.",
    entregas: [
      "Mapa geral das sete coordenadorias distritais",
      "Sete mapas individuais, um por coordenadoria distrital",
      "Mapa das coordenadorias regionais do interior",
    ],
    ferramentas: ["QGIS"],
    creditos: { fonte: "Inventário Cartográfico da SEDUC-AM", datum: "SIRGAS 2000", autoria: "Márcio Lobato" },
    imagens: [
      img(
        "coordenadorias-distritais-de-manaus",
        "mapa-cde-01.webp",
        1600,
        1131,
        "Mapa da Coordenadoria Distrital 01 em verde, com os bairros Centro, Presidente Vargas, Nossa Senhora Aparecida, 14 de Janeiro, Cachoeirinha e São Francisco.",
        "Coordenadoria Distrital 01.",
        { data: "02/10/2025" },
      ),
      img(
        "coordenadorias-distritais-de-manaus",
        "mapa-cde-02.webp",
        1600,
        1131,
        "Mapa da Coordenadoria Distrital 02 em laranja, com bairros como Petrópolis, Japiim, Educandos, Vila Buriti e Distrito Industrial I.",
        "Coordenadoria Distrital 02.",
        { data: "02/10/2025" },
      ),
      img(
        "coordenadorias-distritais-de-manaus",
        "mapa-cde-03.webp",
        1600,
        1131,
        "Mapa da Coordenadoria Distrital 03 em lilás, com bairros como Redenção, Flores, Parque Dez de Novembro, Aleixo e Adrianópolis.",
        "Coordenadoria Distrital 03.",
        { data: "02/10/2025" },
      ),
      img(
        "coordenadorias-distritais-de-manaus",
        "mapa-cde-04.webp",
        1600,
        2263,
        "Mapa vertical da Coordenadoria Distrital 04 em azul-claro, com bairros como Ponta Negra, Planalto, Compensa, Glória e São Raimundo.",
        "Coordenadoria Distrital 04.",
        { data: "02/10/2025" },
      ),
      img(
        "coordenadorias-distritais-de-manaus",
        "mapa-cde-05.webp",
        1600,
        1131,
        "Mapa da Coordenadoria Distrital 05 em rosa, com bairros como Jorge Teixeira, Coroado, Armando Mendes, Mauazinho e Puraquequara.",
        "Coordenadoria Distrital 05.",
        { data: "02/10/2025" },
      ),
      img(
        "coordenadorias-distritais-de-manaus",
        "mapa-cde-06.webp",
        1600,
        1131,
        "Mapa da Coordenadoria Distrital 06 em amarelo, com os bairros Cidade Nova, Cidade de Deus e Novo Aleixo.",
        "Coordenadoria Distrital 06.",
        { data: "02/10/2025" },
      ),
      img(
        "coordenadorias-distritais-de-manaus",
        "mapa-cde-07.webp",
        1600,
        1131,
        "Mapa da Coordenadoria Distrital 07 em azul, com bairros como Tarumã-Açu, Tarumã, Lago Azul, Santa Etelvina e Nova Cidade.",
        "Coordenadoria Distrital 07.",
        { data: "02/10/2025" },
      ),
    ],
    relacionadas: ["mapa-de-coordenadorias-seduc", "mapeamento-cdes-e-cres", "mapa-administrativo-seduc"],
  },
  {
    slug: "mapa-de-coordenadorias-seduc",
    titulo: "Escolas e sedes das coordenadorias em Manaus",
    frente: "mapas",
    resumo: "A área urbana de Manaus dividida entre as sete coordenadorias, com cada escola estadual e as sedes.",
    periodo: "2025",
    situacao: "Entregue",
    atuacao: "Participação",
    descricao:
      "O mapa mostra a área urbana de Manaus dividida entre as sete Coordenadorias Distritais de Educação, com os bairros de cada uma. Cada escola estadual aparece com o seu código e a cor da coordenadoria, e as sedes das coordenadorias ficam em destaque.",
    papel: "Participei da criação do mapa administrativo das coordenadorias em Manaus.",
    entregas: ["Mapa administrativo das coordenadorias, com escolas e sedes"],
    ferramentas: ["QGIS"],
    creditos: { fonte: "Inventário Cartográfico da SEDUC-AM", datum: "SIRGAS 2000", autoria: "Márcio Lobato" },
    imagens: [
      img(
        "mapa-de-coordenadorias-seduc",
        "mapa-coordenadorias-escolas-sedes.webp",
        1600,
        1132,
        "Mapa Administrativo das Coordenadorias, com a área urbana de Manaus dividida por bairros contornados na cor de cada coordenadoria distrital e as escolas estaduais marcadas com alfinetes coloridos.",
        "Escolas e sedes por coordenadoria distrital em Manaus.",
        { data: "29/04/2025" },
      ),
    ],
    relacionadas: ["coordenadorias-distritais-de-manaus"],
  },
  {
    slug: "mapa-escolas-indigenas",
    titulo: "Escolas indígenas da rede estadual do Amazonas",
    frente: "mapas",
    resumo: "As escolas indígenas sobre as terras indígenas, com matrículas por escola e população indígena por município.",
    periodo: "2025",
    situacao: "Entregue",
    atuacao: "Execução",
    descricao:
      "O mapa localiza as escolas indígenas da rede estadual sobre as terras indígenas, a hidrografia e os limites municipais do Amazonas. Mapas auxiliares mostram os alunos matriculados por escola, com dados do SIGEAM de 2024, e a população indígena por município, do Censo 2022 do IBGE. Uma tabela relaciona os povos indígenas aos municípios onde estão presentes.",
    papel: "Fiz o mapa das escolas indígenas da rede estadual, com os mapas auxiliares e a tabela de povos.",
    entregas: [
      "Mapa principal das escolas sobre as terras indígenas",
      "Mapas auxiliares de matrículas e de população indígena",
      "Tabela de povos indígenas por município",
    ],
    ferramentas: ["QGIS"],
    creditos: { fonte: "IBGE", datum: "SIRGAS 2000", autoria: "Márcio Lobato" },
    imagens: [
      img(
        "mapa-escolas-indigenas",
        "mapa-escolas-indigenas.webp",
        1600,
        1132,
        "Mapa Escolas Indígenas da Rede Estadual de Educação do Amazonas, com as escolas como pontos laranja sobre as terras indígenas hachuradas em verde, mapas auxiliares de alunos matriculados e de população indígena e tabela de povos por município.",
        "Escolas indígenas da rede estadual sobre as terras indígenas do Amazonas.",
        { data: "11/11/2025" },
      ),
    ],
    relacionadas: ["mapa-administrativo-seduc"],
  },
  {
    slug: "producao-cartografica",
    titulo: "Produção cartográfica da SEDUC em 2025",
    frente: "mapas",
    resumo: "Os mapas técnicos e temáticos e as plantas que a Secretaria pediu em 2025, feitos a partir do GeoServer.",
    periodo: "2025",
    situacao: "Entregue",
    atuacao: "Execução",
    itemRelatorio: "2.13",
    descricao:
      "A frente transforma dados administrativos da SEDUC em mapas, a partir do banco geográfico institucional (GeoServer). Os produtos incluem mapas técnicos e temáticos, plantas topográficas e plantas de situação e localização das escolas, que embasam o planejamento, os projetos de infraestrutura e as demandas processuais da Secretaria. Os mapas de 2025 desta lista pertencem a esta frente.",
    papel:
      "Executei a frente: mapas técnicos e temáticos, plantas topográficas e plantas de situação e localização das escolas.",
    entregas: ["Mapas técnicos e temáticos", "Plantas topográficas", "Plantas de situação e localização"],
    ferramentas: ["QGIS", "GeoServer"],
    relacionadas: [
      "plantas-de-localizacao-das-escolas",
      "coordenadorias-distritais-de-manaus",
      "mapa-escolas-indigenas",
      "mapeamento-cdes-e-cres",
    ],
  },

  // ---------- Painéis de gestão ----------
  {
    slug: "bi-plano-de-gestao-escolar",
    titulo: "Monitoramento do Plano de Gestão Escolar + R3G",
    frente: "paineis",
    resumo: "O andamento das ações dos planos de gestão escolar por gestão, coordenadoria, bimestre e escola.",
    periodo: "2025",
    situacao: "Em uso",
    atuacao: "Autoria",
    itemRelatorio: "2.23",
    setor: "Núcleo de Inteligência e Gestão (NIG)",
    descricao:
      "O painel dá uma visão integrada do andamento das ações dos planos de gestão escolar, a partir de uma base alimentada pelo NIG e seus assessores. Mostra o status, os estágios de execução e os cronogramas de entrega por tipo de plano, como administrativo e pedagógico, com as ações concluídas, a iniciar, em andamento e atrasadas por gestão, coordenadoria, bimestre e escola. A edição de 2026 está em uso.",
    papel: "Criei o painel, que atende ao Núcleo de Inteligência e Gestão.",
    entregas: ["Painel no Power BI do Plano de Gestão Escolar", "Visão por gestão, coordenadoria, bimestre e escola"],
    ferramentas: ["Power BI", "[DAX]", "[Power Query]"],
    creditos: { autoria: "Márcio Lobato" },
    imagens: [
      ficticia(
        "bi-plano-de-gestao-escolar",
        "painel-plano-gestao-escolar.webp",
        1600,
        914,
        "Painel Monitoramento do Plano de Gestão Escolar 2026 com cartões de total de ações, concluídas, a iniciar, em andamento e atrasadas, gráficos por gestão, coordenadoria, bimestre e tipo de plano e tabela por escola.",
        "Visão geral do Plano de Gestão Escolar 2026: ações por situação, gestão, coordenadoria e bimestre.",
      ),
    ],
  },
  {
    slug: "bi-pacto-de-recomposicao",
    titulo: "Monitoramento do Pacto de Recomposição das Aprendizagens",
    frente: "paineis",
    resumo: "O status das ações de recomposição em nove indicadores, escola por escola.",
    periodo: "2025",
    situacao: "Em uso",
    atuacao: "Autoria",
    itemRelatorio: "2.24",
    setor: "Núcleo de Gestão Curricular (NGC)",
    descricao:
      "O painel acompanha as ações do Pacto Nacional pela Recomposição das Aprendizagens no Ensino Fundamental, por indicador e por escola. Mostra o status de cada ação (em início, em desenvolvimento, estruturado e consolidado) em nove indicadores, como busca ativa, avaliação, formação, currículo repriorizado e ampliação do tempo. Os dados vêm dos formulários do NGC.",
    papel: "Criei o painel, do tratamento das respostas dos formulários às medidas e telas.",
    entregas: ["Painel no Power BI com nove indicadores", "Status das ações por escola"],
    ferramentas: ["Power BI", "Google Forms", "Google Sheets", "DAX", "Power Query"],
    creditos: { autoria: "Márcio Lobato" },
    imagens: [
      ficticia(
        "bi-pacto-de-recomposicao",
        "painel-pacto-recomposicao.webp",
        1600,
        912,
        "Painel de Monitoramento das Ações de Recomposição das Aprendizagens com cartões de status das ações, gráfico de rosca, gráfico de radar por indicador, barras de progressão e tabela de status por indicador.",
        "Status das ações de recomposição nos nove indicadores.",
      ),
    ],
    relacionadas: ["paineis-web-politicas-educacionais"],
  },
  {
    slug: "bi-escolas-das-adolescencias",
    titulo: "Monitoramento do Programa das Adolescências",
    frente: "paineis",
    resumo: "A situação dos Clubes de Aprendizagem por escola, coordenadoria e município, e a visão da rede.",
    periodo: "2025",
    situacao: "Em uso",
    atuacao: "Autoria",
    itemRelatorio: "2.25",
    setor: "Núcleo de Gestão Curricular (NGC)",
    descricao:
      "O painel monitora os Clubes de Aprendizagem nas escolas estaduais do programa. Apresenta a situação de cada escola por indicador, com níveis de 1 a 4 para os clubes e para as práticas pedagógicas, e a visão consolidada por coordenadoria, município e rede. Os dados vêm do formulário do NGC.",
    papel: "Criei o painel, do tratamento das respostas do formulário às medidas e telas.",
    entregas: ["Painel no Power BI dos Clubes de Aprendizagem", "Visão por coordenadoria, município e rede"],
    ferramentas: ["Power BI", "Google Forms", "Google Sheets", "DAX", "Power Query"],
    creditos: { autoria: "Márcio Lobato" },
    imagens: [
      ficticia(
        "bi-escolas-das-adolescencias",
        "painel-escolas-adolescencias.webp",
        1600,
        913,
        "Painel Monitoramento das Escolas das Adolescências com cartões de total de escolas e níveis médios, rosca de ações implementadas, barras por coordenadoria e município, barras empilhadas por nível dos indicadores e gráfico de dispersão.",
        "Situação dos Clubes de Aprendizagem por indicador, coordenadoria e município.",
      ),
    ],
    relacionadas: ["paineis-web-politicas-educacionais"],
  },
  {
    slug: "bi-dados-educacionais",
    titulo: "Dados Educacionais",
    frente: "paineis",
    resumo: "Alunos, escolas e IDEB da rede estadual num painel com mapa por território e calha.",
    periodo: "2025",
    situacao: "Em uso",
    atuacao: "Apoio",
    itemRelatorio: "2.17",
    descricao:
      "O painel acompanha os principais indicadores da educação na rede estadual: o número de alunos e de escolas da capital e do interior, o IDEB das unidades e os dados de localização, com filtros para explorar as informações.",
    papel: "Apoiei o processamento dos dados que alimentam o painel.",
    entregas: ["Dados tratados para o painel"],
    ferramentas: ["Power BI", "Power Query", "DAX", "Python", "SQL"],
    creditos: { autoria: "equipe da SEDUC-AM, com processamento dos dados de Márcio Lobato" },
    imagens: [
      ficticia(
        "bi-dados-educacionais",
        "painel-dados-educacionais.webp",
        1600,
        786,
        "Tela do painel Dados Educacionais com cartões de total de escolas e de alunos, divididos entre capital e interior, e um mapa de satélite do Amazonas com as escolas coloridas por calha.",
        "Visão geral da rede, com o mapa das escolas por território e calha.",
      ),
    ],
  },
  {
    slug: "bi-avaliacao-continua",
    titulo: "Acompanhamento da Avaliação Contínua",
    frente: "paineis",
    resumo: "A participação das escolas nas Avaliações Contínuas por ciclo, ano, componente, coordenadoria e escola.",
    periodo: "2025–2026",
    situacao: "Em andamento",
    atuacao: "Manutenção",
    itemRelatorio: "2.20",
    setor: "DEGESC/NIG",
    descricao:
      "O painel monitora a participação das escolas nas Avaliações Contínuas do Pacto Nacional pela Recomposição das Aprendizagens, nos ciclos I, II e III. Mostra os níveis de participação por ciclo, ano, componente curricular, coordenadoria e escola, de excelente a crítica.",
    papel: "Atualizo o painel, pedido pela DEGESC/NIG, e estou levando-o do Power BI para a web.",
    entregas: ["Painel atualizado a cada ciclo", "Migração para a web em andamento"],
    ferramentas: ["Power BI", "[DAX]"],
    creditos: { autoria: "equipe de ciência de dados; atualização de Márcio Lobato" },
    imagens: [
      ficticia(
        "bi-avaliacao-continua",
        "painel-avaliacao-continua.webp",
        1600,
        913,
        "Painel Monitoramento da Participação Escolar com filtros na lateral, cartões de escolas avaliadas, alunos e participação geral, gráficos por ano e por coordenadoria e tabela de participação por escola.",
        "Participação nas Avaliações Contínuas por ano, coordenadoria e escola.",
      ),
    ],
    relacionadas: ["paineis-web-politicas-educacionais"],
    continuidade: "Sigo atualizando o painel a cada ciclo e levando-o para a web.",
  },
  {
    slug: "paineis-web-politicas-educacionais",
    titulo: "Painéis web das Políticas Educacionais",
    frente: "paineis",
    resumo:
      "Recomposição das Aprendizagens e Escola das Adolescências levadas do Power BI para a web, com os mesmos números.",
    periodo: "2026",
    situacao: "Em desenvolvimento",
    atuacao: "Autoria",
    setor: "Núcleo de Gestão Curricular (NGC)",
    descricao:
      "Site que leva para a web os painéis da Recomposição das Aprendizagens e da Escola das Adolescências. Reúne os painéis numa central de acesso e mantém os mesmos indicadores do Power BI, com filtro cruzado, tabela de escolas com busca, tema escuro e versão para celular. O tratamento dos dados usa o envio mais recente de cada escola e separa as escolas com o mesmo nome. Os painéis do Power BI continuam sendo os oficiais até a validação das áreas.",
    papel:
      "Desenvolvi a central de painéis, os dois painéis, o tratamento dos dados e a ferramenta que atualiza o site. Testei cada medida contra a do Power BI.",
    entregas: [
      "Central de acesso aos painéis",
      "Painel da Recomposição das Aprendizagens",
      "Painel da Escola das Adolescências",
      "Medidas conferidas com as do Power BI",
    ],
    ferramentas: ["JavaScript", "Vite", "ECharts", "Python", "SQL", "DAX", "Supabase", "Git", "Vercel", "FigCraft"],
    creditos: { autoria: "Márcio Lobato" },
    imagens: [
      ficticia(
        "paineis-web-politicas-educacionais",
        "02-recomposicao-visao-geral.webp",
        1600,
        826,
        "Painel web Ações de Recomposição das Aprendizagens, aba Visão geral, com três indicadores, status das ações e barras de status por indicador.",
        "Recomposição das Aprendizagens na web: o status das ações nos nove indicadores.",
      ),
      ficticia(
        "paineis-web-politicas-educacionais",
        "01-hub-paineis-monitoramento.webp",
        1600,
        826,
        "Central Painéis de Monitoramento — Políticas Educacionais, com a Recomposição das Aprendizagens no centro e cartões para os demais painéis.",
        "Central de acesso aos painéis das Políticas Educacionais.",
      ),
      ficticia(
        "paineis-web-politicas-educacionais",
        "04-recomposicao-tabela-de-escolas.webp",
        1600,
        826,
        "Painel web da Recomposição, aba Tabela de escolas, com busca e a situação de cada escola nos nove indicadores.",
        "Tabela de escolas com busca, ordenação e a situação em cada indicador.",
      ),
      ficticia(
        "paineis-web-politicas-educacionais",
        "05-adolescencias-visao-geral.webp",
        1600,
        826,
        "Painel web Escola das Adolescências, aba Visão geral, com quatro indicadores, implementação dos clubes e nível médio por coordenadoria e por município.",
        "Escola das Adolescências na web: níveis médios e implementação dos clubes.",
      ),
      ficticia(
        "paineis-web-politicas-educacionais",
        "06-adolescencias-clubes.webp",
        1600,
        826,
        "Painel web Escola das Adolescências, aba Clubes, com barras de nível 1 a 4 por indicador dos clubes e radar do nível médio.",
        "Níveis dos indicadores dos clubes, em barras e em radar.",
      ),
    ],
    relacionadas: ["bi-pacto-de-recomposicao", "bi-escolas-das-adolescencias"],
    continuidade:
      "Publicados para a validação das áreas; até lá, os painéis do Power BI continuam sendo os oficiais.",
  },
  {
    slug: "padrao-minimo-ambientes-escolares",
    titulo: "Padrão Mínimo dos Ambientes Escolares na web",
    frente: "paineis",
    resumo: "O painel de conformidade dos ambientes das escolas, levado do Power BI para a web com regras corrigidas.",
    periodo: "2026",
    situacao: "Em desenvolvimento",
    atuacao: "Autoria",
    setor: "Núcleo de Inteligência e Gestão (NIG)",
    descricao:
      "Site que vai substituir o painel do Power BI que acompanha a conformidade dos ambientes das escolas estaduais. Mostra a conformidade geral, os quatro sensos, a situação e o diagnóstico de cada escola, os ambientes, o histórico das coletas e a cobertura da rede. O inventário do painel antigo achou três problemas, que foram corrigidos com regras novas aprovadas com o NIG. O Power BI continua em uso até a validação.",
    papel:
      "Faço a migração inteira: o inventário do Power BI, os protótipos, o site, os testes e a ferramenta que lê o arquivo do Power BI. Comparei cada medida com a do painel original.",
    entregas: [
      "Inventário do painel do Power BI, com três problemas corrigidos",
      "Protótipo com 36 telas, no modelo de painéis da SEDUC",
      "Site com as medidas conferidas",
    ],
    ferramentas: ["JavaScript", "Vite", "ECharts", "Python", "SQL", "DAX", "Git", "Vercel", "FigCraft"],
    creditos: { autoria: "Márcio Lobato" },
    imagens: [
      ficticia(
        "padrao-minimo-ambientes-escolares",
        "06-modelo-seduc-resumo.webp",
        1440,
        1550,
        "Painel do Padrão Mínimo no modelo de painéis da SEDUC, com menu lateral, oito cartões, situação das escolas, mapa, coordenadorias e principais pontos da coleta.",
        "O desenho atual, no modelo de painéis da SEDUC.",
      ),
      ficticia(
        "padrao-minimo-ambientes-escolares",
        "03-prototipo-resumo-da-coleta.webp",
        1440,
        1573,
        "Protótipo web do Padrão Mínimo, Resumo da coleta, com cinco cartões, situação e diagnóstico das escolas, mapa por faixa, coordenadorias e principais pontos da coleta.",
        "Protótipo do resumo da coleta: conformidade geral, situação e diagnóstico das escolas.",
      ),
      ficticia(
        "padrao-minimo-ambientes-escolares",
        "04-prototipo-escolas.webp",
        1440,
        1489,
        "Protótipo web do Padrão Mínimo, Visão detalhada, aba Escolas, com escolas por nível de conformidade, como as escolas foram avaliadas e tabela de escolas.",
        "Visão detalhada: escolas por nível de conformidade e tabela de escolas.",
      ),
      ficticia(
        "padrao-minimo-ambientes-escolares",
        "05-prototipo-celular-ambientes.webp",
        780,
        2460,
        "Protótipo do Padrão Mínimo no celular, aba Ambientes, com o cartão da conformidade geral e a conformidade da despensa.",
        "Versão para celular: conformidade por ambiente.",
      ),
      ficticia(
        "padrao-minimo-ambientes-escolares",
        "02-power-bi-atual.webp",
        1600,
        915,
        "Painel do Power BI Padrão Mínimo de Qualidade do Ambiente Escolar, com filtros no topo, cinco cartões de conformidade, gráficos, panoramas e mapa de status.",
        "O painel do Power BI, que continua em uso até a validação da versão web.",
      ),
    ],
    focoCapa: 0,
    continuidade: "Em desenvolvimento no modelo de painéis da SEDUC; o Power BI continua em uso até a validação.",
  },

  // ---------- Sistemas ----------
  {
    slug: "gestao-de-contratos-detin",
    titulo: "Gestão de Contratos DETIN",
    frente: "sistemas",
    resumo: "Sistema web de contratos, aditivos e execução financeira que substitui o controle feito em Apps Script.",
    periodo: "2026",
    situacao: "Em homologação",
    atuacao: "Autoria",
    setor: "DETIN",
    descricao:
      "Sistema de gestão de contratos, termos aditivos e execução financeira, com empenhos, parcelas, liquidações, pagamentos e reconhecimento de dívida. Substitui o sistema anterior, feito em Google Apps Script com uma planilha como banco, sem mudar as telas, as regras e os cálculos que a equipe já usa, e grava tudo num banco PostgreSQL. O sistema antigo continua em uso até a validação.",
    papel:
      "Desenvolvi o sistema sozinho, da arquitetura e do banco de dados às telas e aos testes. Conferi que os totais batem com os do sistema antigo, revisei as 22 páginas de 360 a 1440 px e segui os critérios A e AA de acessibilidade (WCAG).",
    entregas: [
      "Sistema web com dashboard, relatórios e versão para celular",
      "Banco PostgreSQL de contratos, aditivos e execução financeira",
      "Protótipo com 80 telas",
      "Totais iguais aos do sistema antigo",
    ],
    ferramentas: ["Next.js", "TypeScript", "PostgreSQL", "Docker", "Git", "Vercel", "FigCraft"],
    creditos: { autoria: "Márcio Lobato" },
    imagens: [
      ficticia(
        "gestao-de-contratos-detin",
        "02-dashboard-visao-geral.webp",
        1440,
        1180,
        "Dashboard do sistema Gestão de Contratos, com cinco indicadores, barra de onde está o valor vigente, gráfico previsto por realizado por mês e lista do que precisa de atenção.",
        "Dashboard da Gestão de Contratos.",
      ),
      ficticia(
        "gestao-de-contratos-detin",
        "03-contrato-com-termos-aditivos.webp",
        1440,
        1816,
        "Página Contratos com um contrato aberto mostrando os termos aditivos, valores e vigências, e a lista dos demais contratos com execução e situação.",
        "Contratos, com os termos aditivos abertos na linha.",
      ),
      ficticia(
        "gestao-de-contratos-detin",
        "04-liquidacoes-e-pagamentos.webp",
        1440,
        1480,
        "Página Liquidações e pagamentos, com filtros, aviso do valor a pagar e tabela de liquidações com contrato, empenho, parcela, valor e situação.",
        "Execução financeira: liquidações e pagamentos.",
      ),
      img(
        "gestao-de-contratos-detin",
        "01-entrar.webp",
        1440,
        1000,
        "Tela Entrar do sistema Gestão de Contratos, com a faixa azul da marca à esquerda e o campo da chave de acesso à direita.",
        "Entrada no sistema com chave de acesso.",
      ),
      ficticia(
        "gestao-de-contratos-detin",
        "05-celular-dashboard.webp",
        390,
        844,
        "Dashboard do sistema Gestão de Contratos no celular, com os indicadores em coluna.",
        "Dashboard no celular.",
      ),
    ],
    focoCapa: 0,
    continuidade: "Em homologação; o sistema em Apps Script continua em uso até a validação.",
  },
  {
    slug: "sispage",
    titulo: "SISPAGE — Painéis de Gestão",
    frente: "sistemas",
    resumo: "O cadastro dos painéis de BI da Secretaria e o controle de quem acessa cada um.",
    periodo: "2025–2026",
    situacao: "Em andamento",
    atuacao: "Manutenção",
    itemRelatorio: "1.12",
    descricao:
      "O SISPAGE centraliza o cadastro dos painéis de Business Intelligence da SEDUC-AM e o controle de acesso a eles. Cada painel é registrado com descrição, link e responsáveis, organizado por área e liberado a usuários específicos, com permissão de visualização, edição ou administração.",
    papel:
      "Gerencio e alimento o sistema de forma contínua: cadastro os painéis, organizo por área e libero, ajusto e reviso os acessos.",
    entregas: ["Painéis cadastrados e organizados por área", "Acessos dos usuários liberados, ajustados e revisados"],
    ferramentas: ["SISPAGE", "Power BI"],
    continuidade: "Sigo cadastrando os painéis novos e cuidando dos acessos.",
  },
  {
    slug: "mapa-digital-de-escolas",
    titulo: "Mapa Digital de Escolas",
    frente: "sistemas",
    resumo: "O mapa público das escolas estaduais do Amazonas, com a localização vinda da base que ajudei a montar.",
    periodo: "2025",
    situacao: "Em uso",
    atuacao: "Participação",
    itemRelatorio: "1.10",
    descricao:
      "O Mapa Digital de Escolas é uma aplicação web integrada ao site oficial da SEDUC que mostra, em mapa interativo, as escolas estaduais do Amazonas. A consulta é pública: dá para buscar por nome da escola, município ou distrito e filtrar por nível de ensino e modalidade.",
    papel:
      "Participei pela frente de dados: a localização das escolas que o mapa mostra vem da base que ajudei a georreferenciar e manter.",
    entregas: ["Dados geoespaciais das escolas usados no mapa público"],
    ferramentas: ["GeoServer", "QGIS"],
    relacionadas: ["georreferenciamento-das-escolas", "geoserver-da-seduc"],
  },
  {
    slug: "portal-geo",
    titulo: "Portal GEO",
    frente: "sistemas",
    resumo: "A plataforma das informações geográficas e estruturais das escolas, alimentada pelas plantas de cada unidade.",
    periodo: "2025",
    situacao: "Entregue",
    atuacao: "Participação",
    itemRelatorio: "1.14",
    descricao:
      "O Portal GEO foi concebido para centralizar e disponibilizar as informações geográficas e estruturais da rede estadual. A demanda incluiu o protótipo da plataforma e a padronização dos documentos das escolas, como plantas de localização, coordenadas e dados de infraestrutura.",
    papel:
      "Não desenvolvi o sistema. Fiz os testes da plataforma e produzi o conteúdo que ela disponibiliza: as plantas, as coordenadas e os dados estruturais das escolas.",
    entregas: ["Plantas, coordenadas e dados estruturais das escolas", "Testes da plataforma"],
    ferramentas: ["QGIS", "GeoServer"],
    relacionadas: ["plantas-de-localizacao-das-escolas", "georreferenciamento-das-escolas"],
  },
];

/** Cada imagem herda os créditos da atividade; a data padrão é o período. */
function comCreditos({ creditos, ...a }: Atividade): Atividade {
  if (!a.imagens) return a;
  return { ...a, imagens: a.imagens.map((i) => ({ data: a.periodo, ...creditos, ...i })) };
}

export const atividades: Atividade[] = lista.map(comCreditos);

export function atividadePorSlug(slug: string): Atividade | undefined {
  return atividades.find((a) => a.slug === slug);
}

/** Número da atividade, com dois dígitos: a posição dela no site. */
export function numeroDaAtividade(slug: string): string {
  return String(atividades.findIndex((a) => a.slug === slug) + 1).padStart(2, "0");
}

export function nomeDaFrente(id: FrenteId): string {
  return frentes.find((f) => f.id === id)?.nome ?? id;
}

/** A atividade segue em 2027. */
export function estaEmCurso(a: Atividade): boolean {
  return SITUACOES_EM_CURSO.includes(a.situacao);
}

/** Atividades que seguem em 2027. */
export function atividadesEmCurso(): Atividade[] {
  return atividades.filter(estaEmCurso);
}

/** Atuações em que o trabalho é do Márcio: ele criou ou executou. */
export const ATUACOES_PROPRIAS: Atuacao[] = ["Autoria", "Execução"];

/** O trabalho é do Márcio (autoria ou execução), e não participação, apoio ou manutenção. */
export function ehPropria(a: Atividade): boolean {
  return ATUACOES_PROPRIAS.includes(a.atuacao);
}

/** Primeiro e último ano do período ("2023–2025" → [2023, 2025]; "2025" → [2025, 2025]). */
export function anosDoPeriodo(periodo: string): [number, number] {
  const anos = (periodo.match(/\d{4}/g) ?? []).map(Number);
  const inicio = anos[0] ?? 0;
  return [inicio, anos[anos.length - 1] ?? inicio];
}

/** Todos os anos cobertos pelo relatório, do primeiro ao último, contados a partir dos períodos. */
export function anosDoRelatorio(): number[] {
  const limites = atividades.flatMap((a) => anosDoPeriodo(a.periodo));
  const inicio = Math.min(...limites);
  const fim = Math.max(...limites);
  return Array.from({ length: fim - inicio + 1 }, (_, i) => inicio + i);
}

/** Atividades relacionadas que existem (o verificador acusa as que não existem). */
export function relacionadasDe(a: Atividade): Atividade[] {
  return (a.relacionadas ?? []).map(atividadePorSlug).filter((r): r is Atividade => Boolean(r));
}

/** Quantos campos pendentes "[…]" há num valor qualquer (texto, lista ou objeto). */
function contarEm(valor: unknown): number {
  if (typeof valor === "string") return (valor.match(/\[[^[\]]+\]/g) ?? []).length;
  if (Array.isArray(valor)) return valor.reduce((n: number, v) => n + contarEm(v), 0);
  if (valor && typeof valor === "object") return Object.values(valor).reduce((n: number, v) => n + contarEm(v), 0);
  return 0;
}

/** Quantos campos pendentes ainda há nas atividades, ou no valor dado (aviso do desenvolvimento e verificador). */
export function contarPendencias(valor: unknown = atividades): number {
  return contarEm(valor);
}

export { estaPendente };
