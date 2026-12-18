# Pedido original (18/12/2026)

Texto do pedido que deu início ao site, copiado como foi escrito. Única mudança: o caminho do currículo, que veio como marcador, está preenchido.

## Andamento

- Etapa 1 feita: [DESIGN-NOTES.md](../DESIGN-NOTES.md).
- Etapa 2 feita: [INVENTARIO.md](INVENTARIO.md), com as lacunas a responder.
- Etapa 3 feita: [PROPOSTA.md](PROPOSTA.md), aguardando aprovação.
- Etapa 4: plano em [PLANO-DE-IMPLEMENTACAO.md](PLANO-DE-IMPLEMENTACAO.md); começa depois da aprovação da proposta e das respostas às lacunas.

---

Quero criar um site com as minhas atividades na SEDUC-AM, para enviar ao diretor responsável pelo meu contrato. Ele serve para mostrar o que entreguei nesses anos e embasar a continuidade do meu trabalho. O design deve ser o mesmo do meu site de currículo, adaptado para essa finalidade.

REFERÊNCIAS
- Projeto do currículo (somente leitura, não altere nada nele): D:\repositorio\projetos\curriculo_marcio_lobato. Publicado em https://marcio-lobato.vercel.app/
- Projeto atual (onde você vai trabalhar): D:\repositorio\projetos\atividades_seduc
- Documentos com minhas atividades: D:\repositorio\projetos\atividades_seduc\documentacao

ETAPA 1: estudar o projeto do currículo (não escreva código ainda)
Leia o repositório inteiro e registre em DESIGN-NOTES.md, neste projeto:
- stack e versões (Next.js, React, CSS/Tailwind, bibliotecas de animação e de ícones);
- design tokens: cores, tipografia, espaçamentos, raios, sombras, modo claro/escuro;
- estrutura de páginas e componentes, padrão de seções, layout e grid, breakpoints;
- animações e interações (scroll, hover, transições), tom dos textos, idioma.
Mostre um resumo curto do que encontrou e do que pretende reaproveitar.

ETAPA 2: ler meus documentos
Leia todos os documentos de atividades e monte um inventário: título, descrição, o que eu fiz, tecnologias, resultado, período e imagens disponíveis. Use somente atividades da SEDUC. Deixe de fora currículo acadêmico, trabalhos externos e conteúdo pessoal.
- Não invente números, resultados, datas nem projetos. Se faltar informação, liste as lacunas e me pergunte.
- Se uma imagem mostrar dados pessoais, de alunos, de servidores ou sensíveis, avise antes de usá-la e sugira ocultar ou desfocar.

ETAPA 3: proposta de estrutura (aguarde minha aprovação)
O leitor é um diretor que quer ver entrega e valor, não detalhes técnicos. Proponha:
- seções do site (por exemplo: apresentação curta, atividades agrupadas por área, destaques, contato);
- como agrupar as atividades e qual o nível de detalhe de cada uma (card + página ou modal de detalhe);
- quais campos aparecem em cada atividade.
Pare aqui e me mostre a proposta.

ETAPA 4: implementar, depois da minha aprovação
- Mesma stack, mesmo design system e mesmos padrões de código do projeto do currículo. Pode adaptar componentes, mas sem copiar texto pessoal do currículo.
- Conteúdo separado do código: um arquivo de dados (JSON, TS ou MDX) com as atividades; os componentes só renderizam. Adicionar uma atividade nova deve exigir apenas editar esse arquivo.
- Imagens com next/image, alt descritivo e tamanhos otimizados.
- Português do Brasil, responsivo (mobile primeiro), acessível (contraste, foco, navegação por teclado) e rápido.
- Sem links ou dados internos sensíveis. Adicionar noindex, porque o site é para envio direto e não para busca.
- Fazer deploy como projeto separado na Vercel.

CRITÉRIOS DE ACEITE
- Visualmente reconhecível como da mesma família do site do currículo.
- Nenhuma informação sem fonte nos meus documentos.
- Build e lint passam sem erros e sem warnings relevantes.
- No fim, um resumo do que foi feito e das pendências (lacunas de conteúdo, imagens a tratar).
