/**
 * Projetos exibidos na seção "Projetos".
 *
 * Cada projeto tem:
 *  - categoria: usada pelo filtro (React, Next.js, CSS & Layout, Qualidade)
 *  - tecnologias: viram as tags do card e alimentam a contagem em "Habilidades"
 *  - imagens: capa + telas extras mostradas no detalhe (pasta /public/projetos)
 *  - repositorio / demo: links externos (demo é opcional)
 *
 * ⚠️ Confira os links de repositório e demo antes de publicar.
 */
const GITHUB = 'https://github.com/yyunkprod0244-gif';
const PAGES = 'https://yyunkprod0244-gif.github.io';

export const projetos = [
  {
    id: 'pauta',
    titulo: 'Pauta',
    subtitulo: 'Todo List com React avançado',
    categoria: 'React',
    ano: 2026,
    resumo:
      'Lista de tarefas com estado global via Context API, hooks customizados e memoização para evitar renderizações desnecessárias.',
    descricao:
      'A Pauta é uma lista de tarefas pensada como laboratório de React avançado. O estado das tarefas vive em um Context, consumido por um hook customizado que expõe ações de adicionar, concluir, remover e filtrar. Componentes de item são memorizados com React.memo e a lista filtrada é derivada com useMemo, o que mantém a interface fluida mesmo com muitas tarefas. O layout foi construído mobile first, com botão de tema em cor neutra.',
    destaques: [
      'Context API + hook customizado (useTarefas) isolando a regra de negócio',
      'useMemo e React.memo para evitar re-renderizações',
      'Filtros: todas, pendentes e concluídas',
      'Layout mobile first com alternância de tema',
    ],
    tecnologias: ['React', 'Context API', 'Hooks', 'useMemo', 'CSS'],
    imagens: [
      { src: 'projetos/pauta-capa.svg', alt: 'Tela principal da Pauta com a lista de tarefas' },
      { src: 'projetos/pauta-detalhe.svg', alt: 'Pauta com filtros de tarefas aplicados' },
    ],
    repositorio: `${GITHUB}/todo-react-avancado`,
    demo: null,
  },
  {
    id: 'comanda',
    titulo: 'Comanda',
    subtitulo: 'Micro Frontends com Module Federation',
    categoria: 'Next.js',
    ano: 2026,
    resumo:
      'Cardápio e pedido como micro frontends independentes, orquestrados por um container Next.js e conversando por eventos globais.',
    descricao:
      'A Comanda divide um sistema de pedidos de restaurante em três aplicações Next.js (Pages Router): um Container que carrega, em tempo de execução, o Micro Cardápio e o Micro Pedido via Webpack Module Federation. Os micro frontends não se importam diretamente — se comunicam por eventos globais do navegador, o que permite evoluir e publicar cada parte de forma independente. Tudo organizado em um monorepo com README explicando a arquitetura.',
    destaques: [
      'Três apps Next.js: Container, Micro Cardápio e Micro Pedido',
      'Carregamento remoto em runtime com Module Federation',
      'Comunicação desacoplada por CustomEvent',
      'Monorepo com scripts para subir tudo junto',
    ],
    tecnologias: ['Next.js', 'Module Federation', 'Webpack', 'React', 'Monorepo'],
    imagens: [
      { src: 'projetos/comanda-capa.svg', alt: 'Container da Comanda exibindo cardápio e pedido lado a lado' },
      { src: 'projetos/comanda-detalhe.svg', alt: 'Diagrama dos micro frontends da Comanda' },
    ],
    repositorio: `${GITHUB}/comanda-micro-frontends`,
    demo: null,
  },
  {
    id: 'cometa',
    titulo: 'Cometa',
    subtitulo: 'Pipeline de CI/CD com GitHub Actions',
    categoria: 'Qualidade',
    ano: 2026,
    resumo:
      'App de metas em Vite + React com pipeline que roda lint, testes e build a cada push e publica sozinho no GitHub Pages.',
    descricao:
      'O Cometa é um app de metas feito em Vite + React que serviu de base para um pipeline de integração e entrega contínuas. Cada push na branch main dispara um workflow do GitHub Actions que instala as dependências, roda o lint, executa os testes e gera o build; se tudo passar, o site é publicado automaticamente no GitHub Pages. Se qualquer etapa falhar, o deploy é bloqueado.',
    destaques: [
      'Workflow com jobs de lint, testes, build e deploy',
      'Deploy automático no GitHub Pages a cada push na main',
      'Deploy bloqueado quando lint ou testes falham',
      'Documentação do pipeline no README',
    ],
    tecnologias: ['GitHub Actions', 'Vite', 'React', 'GitHub Pages', 'Testes'],
    imagens: [
      { src: 'projetos/cometa-capa.svg', alt: 'Tela do app Cometa com metas em andamento' },
      { src: 'projetos/cometa-detalhe.svg', alt: 'Etapas do pipeline de CI/CD do Cometa' },
    ],
    repositorio: `${GITHUB}/cometa-metas`,
    demo: `${PAGES}/cometa-metas/`,
  },
  {
    id: 'nebula',
    titulo: 'Nébula',
    subtitulo: 'Testes unitários em Next.js 15',
    categoria: 'Next.js',
    ano: 2026,
    resumo:
      'Lista de tarefas em Next.js 15 com App Router e TypeScript, coberta por testes com Jest e Testing Library.',
    descricao:
      'A Nébula combina Server Components e Client Components do Next.js 15: a listagem é renderizada no servidor, enquanto o formulário <NovaTarefa /> é interativo no cliente. A contagem de tarefas fica no hook useContadorDeTarefas. Componentes e hook são testados com Jest e Testing Library, simulando a interação do usuário. Visual com degradê e alternância de tema.',
    destaques: [
      'Server Component para a lista e Client Component para o formulário',
      'Hook useContadorDeTarefas testado de forma isolada',
      'Testes de interação com Testing Library',
      'TypeScript em todo o projeto',
    ],
    tecnologias: ['Next.js', 'TypeScript', 'Jest', 'Testing Library', 'Testes'],
    imagens: [
      { src: 'projetos/nebula-capa.svg', alt: 'Tela da Nébula com tarefas e formulário' },
      { src: 'projetos/nebula-detalhe.svg', alt: 'Resultado dos testes da Nébula no terminal' },
    ],
    repositorio: `${GITHUB}/nebula-tarefas`,
    demo: null,
  },
  {
    id: 'nova-dimensao',
    titulo: 'Nova Dimensão Web',
    subtitulo: 'Landing page com SASS modular e BEM',
    categoria: 'CSS & Layout',
    ano: 2026,
    resumo:
      'Site de agência criativa refatorado com metodologia BEM e convertido para SASS modular com partials, variáveis e mixins.',
    descricao:
      'O projeto começou como uma página de agência em HTML e CSS e passou por duas refatorações. Na primeira, todo o CSS foi reescrito com BEM, sem seletores de ID. Na segunda, o estilo foi dividido em partials SASS (_variaveis, _mixins, _base, _layout, _componentes) importados com @use e compilados via Node.js. O resultado é um visual 3D interativo com botão de tema e um CSS fácil de manter.',
    destaques: [
      'Classes BEM, sem seletores de ID',
      'Partials SASS com @use, variáveis e mixins',
      'Compilação via scripts Node.js',
      'Visual 3D interativo com alternância de tema',
    ],
    tecnologias: ['SASS', 'BEM', 'HTML', 'CSS', 'JavaScript'],
    imagens: [
      { src: 'projetos/nova-dimensao-capa.svg', alt: 'Página inicial da Nova Dimensão Web' },
      { src: 'projetos/nova-dimensao-detalhe.svg', alt: 'Estrutura de partials SASS do projeto' },
    ],
    repositorio: `${GITHUB}/nova-dimensao-web`,
    demo: null,
  },
  {
    id: 'estilo-livre',
    titulo: 'Estilo Livre',
    subtitulo: 'Barbearia com Bootstrap e otimização de performance',
    categoria: 'CSS & Layout',
    ano: 2026,
    resumo:
      'Site de barbearia feito com Bootstrap e depois otimizado com base em relatórios do Lighthouse (antes e depois).',
    descricao:
      'A Estilo Livre é uma barbearia fictícia com seções de início, sobre, serviços, depoimentos e contato, construída com o grid e os componentes do Bootstrap. Numa segunda etapa o site virou estudo de performance: imagens convertidas para WebP/AVIF com lazy loading, CSS e JS minificados, código morto removido e bibliotecas mais enxutas. Os relatórios do Lighthouse de antes e depois estão documentados no README.',
    destaques: [
      'Layout responsivo com grid e componentes do Bootstrap',
      'Imagens em WebP/AVIF com lazy loading',
      'Minificação e remoção de código morto',
      'Comparativo Lighthouse antes × depois no README',
    ],
    tecnologias: ['Bootstrap', 'Lighthouse', 'Performance', 'HTML', 'CSS'],
    imagens: [
      { src: 'projetos/estilo-livre-capa.svg', alt: 'Página inicial da barbearia Estilo Livre' },
      { src: 'projetos/estilo-livre-detalhe.svg', alt: 'Notas do Lighthouse antes e depois da otimização' },
    ],
    repositorio: `${GITHUB}/barbearia-performance`,
    demo: null,
  },
];

/** Categorias disponíveis no filtro, na ordem em que aparecem. */
export const categorias = ['Todos', 'React', 'Next.js', 'CSS & Layout', 'Qualidade'];
