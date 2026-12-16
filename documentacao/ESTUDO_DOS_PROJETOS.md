# Estudo dos projetos

Este inventário foi preparado a partir de `Atuação de Márcio Lobato — projetos GETAG 2025 e geoprocessamento 2023–2026.pdf`, `RELATÓRIO_GETAG_2025.pdf` e `prompt-site-atividades.md`.

## Como completar cada atividade

- As 21 pastas de imagens já estão preparadas em `public/atividades/<slug>/`. Consulte o [guia das pastas e dos arquivos de cada atividade](GUIA_PASTA_ATIVIDADES.md) para localizar a pasta correta.
- Coloque mapas, plantas, capturas de painéis e telas na pasta correspondente em `public/atividades/`.
- Acrescente contexto e detalhes em `src/content/activities/<slug>.ts`, nos campos `papel`, `descricao` e, quando couber, `setorSolicitante`.
- Ao registrar uma imagem, informe `src`, `alt`, `width` e `height`; a legenda é opcional. O caminho começa em `/atividades/<slug>/`.
- Cada `.ts` contém o registro completo da atividade. Não há um segundo índice para editar: o projeto encontra os arquivos automaticamente.

## Pontos mantidos para confirmação

- O resumo atribui 14 projetos ao Relatório GETAG 2025, mas lista 3 sistemas, 5 frentes de geoprocessamento e 5 painéis de BI, que somam 13. Mantive os 13 registros explicitamente descritos.
- O item 2.15, “Disponibilização dos Dados”, aparece no relatório, mas o resumo marca a participação como não confirmada. Não criei uma atividade para esse item.
- “Mapa de coordenadorias SEDUC” e “Mapa de coordenadorias de Manaus e coordenadorias regionais” foram mantidos separados conforme a lista fornecida. O resumo indica que podem ser a mesma entrega ou etapas relacionadas.
- O georreferenciamento e as plantas de 2023–2025 podem se relacionar com o item 2.13, “Produção Cartográfica”. Mantive os registros separados como na lista fornecida; as descrições podem ser ajustadas quando os escopos forem confirmados.
- Os oito trabalhos fora do relatório têm apenas o intervalo 2023–2025, exceto o mapa administrativo, que é de 2026. Não foram inferidos meses ou datas mais precisas.
