# Guia das pastas de atividades

As pastas para imagens das **21 atividades cadastradas** já estão em `public/atividades/`. Cada pasta tem o mesmo slug do arquivo que guarda os dados da atividade.

## Onde colocar as imagens

1. Salve o mapa, a planta, a captura do painel ou a tela do sistema na pasta da atividade indicada na lista abaixo.
2. Prefira WebP ou PNG, com até **1600 pixels de largura**. PNG costuma preservar melhor textos pequenos e linhas de mapas; use WebP quando a imagem continuar legível.
3. Pode manter o nome original do arquivo. A pasta escolhida identifica a qual projeto ele pertence; não é preciso renomeá-lo para fazer essa associação.
4. Para a imagem aparecer no site, também é preciso adicioná-la à lista `imagens` do arquivo `.ts` da atividade. Só colocar o arquivo na pasta não atualiza a galeria.

Exemplo para a atividade Portal GEO, se a imagem tiver 1600 × 900 pixels:

```ts
imagens: [
  {
    src: "/atividades/portal-geo/visao-geral.webp",
    alt: "Tela do Portal GEO com as informações geoespaciais das escolas.",
    legenda: "Consulta de informações das unidades escolares.",
    width: 1600,
    height: 900,
  },
],
```

O texto `alt` deve explicar o que aparece na imagem. A legenda é opcional. Use as dimensões reais do arquivo.

## Onde registrar as informações

O arquivo `.ts` listado para cada atividade é o lugar para atualizar título, categoria, período, tipo de atuação, papel, descrição e, quando houver, setor solicitante e item do relatório. Não é necessário criar um segundo arquivo de informações: o site lê esses dados diretamente do `.ts`.

## Lista das atividades

| Atividade | Pasta para imagens | Arquivo das informações |
| --- | --- | --- |
| Atualização de Dados no Servidor — GeoServer | `public/atividades/atualizacao-de-dados-no-servidor-geoserver/` | `src/content/activities/atualizacao-de-dados-no-servidor-geoserver.ts` |
| BI Acompanhamento de Avaliação Contínua | `public/atividades/bi-acompanhamento-avaliacao-continua/` | `src/content/activities/bi-acompanhamento-avaliacao-continua.ts` |
| BI Dados Educacionais | `public/atividades/bi-dados-educacionais/` | `src/content/activities/bi-dados-educacionais.ts` |
| BI Monitoramento Pacto de Recomposição | `public/atividades/bi-monitoramento-pacto-recomposicao/` | `src/content/activities/bi-monitoramento-pacto-recomposicao.ts` |
| BI Monitoramento do Programa das Adolescências | `public/atividades/bi-monitoramento-programa-adolescencias/` | `src/content/activities/bi-monitoramento-programa-adolescencias.ts` |
| BI Plano de Gestão Escolar + R3G | `public/atividades/bi-plano-de-gestao-escolar-r3g/` | `src/content/activities/bi-plano-de-gestao-escolar-r3g.ts` |
| Criação e gerenciamento do GeoServer da SEDUC | `public/atividades/criacao-e-gerenciamento-do-geoserver-seduc/` | `src/content/activities/criacao-e-gerenciamento-do-geoserver-seduc.ts` |
| Escolas em Risco Ambiental | `public/atividades/escolas-em-risco-ambiental/` | `src/content/activities/escolas-em-risco-ambiental.ts` |
| Estudos Espaciais | `public/atividades/estudos-espaciais/` | `src/content/activities/estudos-espaciais.ts` |
| Georreferenciamento e plantas cartográficas de todas as escolas da SEDUC | `public/atividades/georreferenciamento-e-plantas-cartograficas-de-todas-as-escolas-da-seduc/` | `src/content/activities/georreferenciamento-e-plantas-cartograficas-de-todas-as-escolas-da-seduc.ts` |
| Mapa administrativo SEDUC | `public/atividades/mapa-administrativo-seduc/` | `src/content/activities/mapa-administrativo-seduc.ts` |
| Mapa de coordenadorias de Manaus e coordenadorias regionais | `public/atividades/mapa-de-coordenadorias-de-manaus-e-regionais/` | `src/content/activities/mapa-de-coordenadorias-de-manaus-e-regionais.ts` |
| Mapa de coordenadorias SEDUC | `public/atividades/mapa-de-coordenadorias-seduc/` | `src/content/activities/mapa-de-coordenadorias-seduc.ts` |
| Mapa Digital de Escolas SEDUC | `public/atividades/mapa-digital-de-escolas-seduc/` | `src/content/activities/mapa-digital-de-escolas-seduc.ts` |
| Mapa indígena e educação SEDUC | `public/atividades/mapa-indigena-e-educacao-seduc/` | `src/content/activities/mapa-indigena-e-educacao-seduc.ts` |
| Mapeamento das CDE's e CRE's | `public/atividades/mapeamento-cdes-e-cres/` | `src/content/activities/mapeamento-cdes-e-cres.ts` |
| Mapeamento e georreferenciamento das escolas da capital e do interior | `public/atividades/mapeamento-georreferenciamento-escolas-capital-interior/` | `src/content/activities/mapeamento-georreferenciamento-escolas-capital-interior.ts` |
| Plantas de localização das escolas | `public/atividades/plantas-de-localizacao-das-escolas/` | `src/content/activities/plantas-de-localizacao-das-escolas.ts` |
| Portal GEO | `public/atividades/portal-geo/` | `src/content/activities/portal-geo.ts` |
| Produção Cartográfica | `public/atividades/producao-cartografica/` | `src/content/activities/producao-cartografica.ts` |
| SISPAGE — Painéis de Gestão | `public/atividades/sispage-paineis-de-gestao/` | `src/content/activities/sispage-paineis-de-gestao.ts` |

Para as observações sobre o que foi mantido em aberto na documentação original, consulte [Estudo dos projetos](ESTUDO_DOS_PROJETOS.md).
