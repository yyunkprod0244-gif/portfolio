/**
 * Projetos exibidos na seção "Projetos".
 *
 * Cada projeto tem:
 *  - categoria: id de uma das "categorias" do fim do arquivo (usada pelo filtro)
 *  - tecnologias: viram as tags do card e alimentam a contagem em "Habilidades"
 *  - imagens: capa + telas extras mostradas no detalhe (pasta /public/projetos);
 *    src pode ser { pt, en } para trocar a imagem junto com o idioma (arquivo -en.svg)
 *  - repositorio / demo: links externos (os dois são opcionais: use null para esconder)
 *  - emAndamento: true mostra o selo "Em desenvolvimento" no card e no detalhe
 *
 * Textos traduzíveis são escritos como { pt: '...', en: '...' }.
 *
 * ⚠️ Confira os links de repositório e demo antes de publicar.
 */
const GITHUB = 'https://github.com/yyunkprod0244-gif';
const PAGES = 'https://yyunkprod0244-gif.github.io';

// Tecnologias com nome diferente em cada idioma (use as mesmas em habilidades.js)
const IA = { pt: 'IA', en: 'AI' };
const TESTES = { pt: 'Testes', en: 'Testing' };

export const projetos = [
  {
    id: 'atlas',
    titulo: { pt: 'Torre Atlas', en: 'Atlas Tower' },
    subtitulo: {
      pt: 'Empresa de sites em 3D movida a agentes de IA',
      en: 'A 3D web agency powered by AI agents',
    },
    categoria: 'ia',
    ano: 2026,
    emAndamento: true,
    resumo: {
      pt: 'Uma torre 3D de 9 andares onde agentes de IA tocam uma empresa de criação de sites, com assistente de voz, estúdio de vídeo e publicação nas redes.',
      en: 'A 9-floor 3D tower where AI agents run a website-building company, with a voice assistant, a video studio and social media publishing.',
    },
    descricao: {
      pt: 'A Torre Atlas é o meu maior projeto pessoal e ainda está em construção. A empresa Atlas Digital Engineering é desenhada como uma torre em 3D com 9 andares e 54 salas, e cada departamento tem agentes de IA trabalhando. No centro fica o Mega Brain, que distribui o trabalho entre os andares e mostra tudo ao vivo. Junto da torre vêm a assistente de voz Capri, um Estúdio que edita vídeos com FFmpeg e gera legendas com Whisper, uma página de Publicação que agenda posts pelas APIs oficiais das redes e o site de vendas da empresa. Tudo roda em um servidor Node.js local, com a IA ligada pela API do Claude ou por modelos locais.',
      en: 'Atlas Tower is my biggest personal project and is still under construction. The company, Atlas Digital Engineering, is drawn as a 3D tower with 9 floors and 54 rooms, and every department has AI agents at work. At the center is the Mega Brain, which distributes work across the floors and shows everything live. Alongside the tower come the Capri voice assistant, a Studio that edits videos with FFmpeg and generates subtitles with Whisper, a Publishing page that schedules posts through the official social media APIs, and the company sales website. Everything runs on a local Node.js server, with AI connected through the Claude API or local models.',
    },
    destaques: [
      {
        pt: 'Torre 3D interativa com Three.js: 9 andares, 54 salas e agentes',
        en: 'Interactive 3D tower with Three.js: 9 floors, 54 rooms and agents',
      },
      {
        pt: 'Servidor Node.js com rotas de IA, voz, estúdio e publicação',
        en: 'Node.js server with AI, voice, studio and publishing routes',
      },
      {
        pt: 'Assistente de voz ligada à API do Claude ou a uma IA local',
        en: 'Voice assistant connected to the Claude API or a local model',
      },
      {
        pt: 'Edição de vídeo automatizada com FFmpeg e legendas com Whisper',
        en: 'Automated video editing with FFmpeg and Whisper subtitles',
      },
      {
        pt: 'Central de Controle: cada departamento fica desligado, pede aprovação ou age sozinho',
        en: 'Control Center: each department is off, asks for approval or acts on its own',
      },
    ],
    tecnologias: [IA, 'Node.js', 'JavaScript', 'Three.js', 'Claude API', 'FFmpeg'],
    imagens: [
      {
        src: { pt: 'projetos/atlas-capa.svg', en: 'projetos/atlas-capa-en.svg' },
        alt: { pt: 'A Torre Atlas em 3D com os andares iluminados', en: 'Atlas Tower in 3D with its floors lit up' },
      },
      {
        src: { pt: 'projetos/atlas-detalhe.svg', en: 'projetos/atlas-detalhe-en.svg' },
        alt: {
          pt: 'Módulos da Torre Atlas: torre, Capri, Estúdio, Publicação e site',
          en: 'Atlas Tower modules: tower, Capri, Studio, Publishing and website',
        },
      },
    ],
    repositorio: `${GITHUB}/atlas-torre`,
    demo: null,
  },
  {
    id: 'pauta',
    titulo: 'Pauta',
    subtitulo: { pt: 'Todo List com React avançado', en: 'To-do list with advanced React' },
    categoria: 'react',
    ano: 2026,
    resumo: {
      pt: 'Lista de tarefas com estado global via Context API, hooks customizados e memoização para evitar renderizações desnecessárias.',
      en: 'A to-do list with global state via the Context API, custom hooks and memoization to avoid unnecessary re-renders.',
    },
    descricao: {
      pt: 'A Pauta é uma lista de tarefas pensada como laboratório de React avançado. O estado das tarefas vive em um Context, consumido por um hook customizado que expõe ações de adicionar, concluir, remover e filtrar. Componentes de item são memorizados com React.memo e a lista filtrada é derivada com useMemo, o que mantém a interface fluida mesmo com muitas tarefas. O layout foi construído mobile first, com botão de tema em cor neutra.',
      en: 'Pauta is a to-do list built as an advanced React lab. Task state lives in a Context, consumed by a custom hook that exposes add, complete, remove and filter actions. Item components are memoized with React.memo and the filtered list is derived with useMemo, which keeps the interface smooth even with many tasks. The layout is mobile first, with a neutral-colored theme switch.',
    },
    destaques: [
      {
        pt: 'Context API + hook customizado (useTarefas) isolando a regra de negócio',
        en: 'Context API + custom hook (useTarefas) isolating the business logic',
      },
      { pt: 'useMemo e React.memo para evitar re-renderizações', en: 'useMemo and React.memo to avoid re-renders' },
      { pt: 'Filtros: todas, pendentes e concluídas', en: 'Filters: all, pending and completed' },
      { pt: 'Layout mobile first com alternância de tema', en: 'Mobile-first layout with theme switching' },
    ],
    tecnologias: ['React', 'Context API', 'Hooks', 'useMemo', 'CSS'],
    imagens: [
      {
        src: { pt: 'projetos/pauta-capa.svg', en: 'projetos/pauta-capa-en.svg' },
        alt: { pt: 'Tela principal da Pauta com a lista de tarefas', en: 'Pauta main screen with the task list' },
      },
      {
        src: { pt: 'projetos/pauta-detalhe.svg', en: 'projetos/pauta-detalhe-en.svg' },
        alt: { pt: 'Pauta com filtros de tarefas aplicados', en: 'Pauta with task filters applied' },
      },
    ],
    repositorio: `${GITHUB}/check.in`,
    demo: null,
  },
  {
    id: 'comanda',
    titulo: 'Comanda',
    subtitulo: { pt: 'Micro Frontends com Module Federation', en: 'Micro frontends with Module Federation' },
    categoria: 'nextjs',
    ano: 2026,
    resumo: {
      pt: 'Cardápio e pedido como micro frontends independentes, orquestrados por um container Next.js e conversando por eventos globais.',
      en: 'Menu and order as independent micro frontends, orchestrated by a Next.js container and talking through global events.',
    },
    descricao: {
      pt: 'A Comanda divide um sistema de pedidos de restaurante em três aplicações Next.js (Pages Router): um Container que carrega, em tempo de execução, o Micro Cardápio e o Micro Pedido via Webpack Module Federation. Os micro frontends não se importam diretamente — se comunicam por eventos globais do navegador, o que permite evoluir e publicar cada parte de forma independente. Tudo organizado em um monorepo com README explicando a arquitetura.',
      en: "Comanda splits a restaurant ordering system into three Next.js apps (Pages Router): a Container that loads the Menu and Order micro frontends at runtime via Webpack Module Federation. The micro frontends don't import each other — they communicate through global browser events, so each part can evolve and ship independently. Everything lives in a monorepo with a README explaining the architecture.",
    },
    destaques: [
      {
        pt: 'Três apps Next.js: Container, Micro Cardápio e Micro Pedido',
        en: 'Three Next.js apps: Container, Menu micro frontend and Order micro frontend',
      },
      { pt: 'Carregamento remoto em runtime com Module Federation', en: 'Remote loading at runtime with Module Federation' },
      { pt: 'Comunicação desacoplada por CustomEvent', en: 'Decoupled communication via CustomEvent' },
      { pt: 'Monorepo com scripts para subir tudo junto', en: 'Monorepo with scripts to run everything together' },
    ],
    tecnologias: ['Next.js', 'Module Federation', 'Webpack', 'React', 'Monorepo'],
    imagens: [
      {
        src: { pt: 'projetos/comanda-capa.svg', en: 'projetos/comanda-capa-en.svg' },
        alt: {
          pt: 'Container da Comanda exibindo cardápio e pedido lado a lado',
          en: 'Comanda container showing menu and order side by side',
        },
      },
      {
        src: { pt: 'projetos/comanda-detalhe.svg', en: 'projetos/comanda-detalhe-en.svg' },
        alt: { pt: 'Diagrama dos micro frontends da Comanda', en: 'Diagram of the Comanda micro frontends' },
      },
    ],
    repositorio: `${GITHUB}/comanda-micro-frontends`,
    demo: null,
  },
  {
    id: 'cometa',
    titulo: 'Cometa',
    subtitulo: { pt: 'Pipeline de CI/CD com GitHub Actions', en: 'CI/CD pipeline with GitHub Actions' },
    categoria: 'qualidade',
    ano: 2026,
    resumo: {
      pt: 'App de metas em Vite + React com pipeline que roda lint, testes e build a cada push e publica sozinho no GitHub Pages.',
      en: 'A goals app in Vite + React with a pipeline that runs lint, tests and build on every push and deploys itself to GitHub Pages.',
    },
    descricao: {
      pt: 'O Cometa é um app de metas feito em Vite + React que serviu de base para um pipeline de integração e entrega contínuas. Cada push na branch main dispara um workflow do GitHub Actions que instala as dependências, roda o lint, executa os testes e gera o build; se tudo passar, o site é publicado automaticamente no GitHub Pages. Se qualquer etapa falhar, o deploy é bloqueado.',
      en: 'Cometa is a goals app built with Vite + React that served as the base for a continuous integration and delivery pipeline. Every push to the main branch triggers a GitHub Actions workflow that installs dependencies, runs lint, runs the tests and builds the app; if everything passes, the site is deployed to GitHub Pages automatically. If any step fails, the deploy is blocked.',
    },
    destaques: [
      { pt: 'Workflow com jobs de lint, testes, build e deploy', en: 'Workflow with lint, test, build and deploy jobs' },
      {
        pt: 'Deploy automático no GitHub Pages a cada push na main',
        en: 'Automatic deploy to GitHub Pages on every push to main',
      },
      { pt: 'Deploy bloqueado quando lint ou testes falham', en: 'Deploy blocked when lint or tests fail' },
      { pt: 'Documentação do pipeline no README', en: 'Pipeline documented in the README' },
    ],
    tecnologias: ['GitHub Actions', 'Vite', 'React', 'GitHub Pages', TESTES],
    imagens: [
      {
        src: { pt: 'projetos/cometa-capa.svg', en: 'projetos/cometa-capa-en.svg' },
        alt: { pt: 'Tela do app Cometa com metas em andamento', en: 'Cometa app screen with goals in progress' },
      },
      {
        src: 'projetos/cometa-detalhe.svg',
        alt: { pt: 'Etapas do pipeline de CI/CD do Cometa', en: 'Stages of the Cometa CI/CD pipeline' },
      },
    ],
    repositorio: `${GITHUB}/cometa-metas`,
    demo: `${PAGES}/cometa-metas/`,
  },
  {
    id: 'nebula',
    titulo: 'Nébula',
    subtitulo: { pt: 'Testes unitários em Next.js 15', en: 'Unit testing in Next.js 15' },
    categoria: 'nextjs',
    ano: 2026,
    resumo: {
      pt: 'Lista de tarefas em Next.js 15 com App Router e TypeScript, coberta por testes com Jest e Testing Library.',
      en: 'A to-do list in Next.js 15 with the App Router and TypeScript, covered by tests with Jest and Testing Library.',
    },
    descricao: {
      pt: 'A Nébula combina Server Components e Client Components do Next.js 15: a listagem é renderizada no servidor, enquanto o formulário <NovaTarefa /> é interativo no cliente. A contagem de tarefas fica no hook useContadorDeTarefas. Componentes e hook são testados com Jest e Testing Library, simulando a interação do usuário. Visual com degradê e alternância de tema.',
      en: 'Nébula combines Next.js 15 Server Components and Client Components: the list is rendered on the server, while the <NovaTarefa /> form is interactive on the client. Task counting lives in the useContadorDeTarefas hook. Components and the hook are tested with Jest and Testing Library, simulating user interaction. Gradient visuals with theme switching.',
    },
    destaques: [
      {
        pt: 'Server Component para a lista e Client Component para o formulário',
        en: 'Server Component for the list and Client Component for the form',
      },
      { pt: 'Hook useContadorDeTarefas testado de forma isolada', en: 'useContadorDeTarefas hook tested in isolation' },
      { pt: 'Testes de interação com Testing Library', en: 'Interaction tests with Testing Library' },
      { pt: 'TypeScript em todo o projeto', en: 'TypeScript across the whole project' },
    ],
    tecnologias: ['Next.js', 'TypeScript', 'Jest', 'Testing Library', TESTES],
    imagens: [
      {
        src: { pt: 'projetos/nebula-capa.svg', en: 'projetos/nebula-capa-en.svg' },
        alt: { pt: 'Tela da Nébula com tarefas e formulário', en: 'Nébula screen with tasks and form' },
      },
      {
        src: { pt: 'projetos/nebula-detalhe.svg', en: 'projetos/nebula-detalhe-en.svg' },
        alt: { pt: 'Resultado dos testes da Nébula no terminal', en: 'Nébula test results in the terminal' },
      },
    ],
    repositorio: `${GITHUB}/nebula-tarefas`,
    demo: null,
  },
  {
    id: 'nova-dimensao',
    titulo: 'Nova Dimensão Web',
    subtitulo: { pt: 'Landing page com SASS modular e BEM', en: 'Landing page with modular SASS and BEM' },
    categoria: 'css',
    ano: 2026,
    resumo: {
      pt: 'Site de agência criativa refatorado com metodologia BEM e convertido para SASS modular com partials, variáveis e mixins.',
      en: 'A creative agency website refactored with the BEM methodology and converted to modular SASS with partials, variables and mixins.',
    },
    descricao: {
      pt: 'O projeto começou como uma página de agência em HTML e CSS e passou por duas refatorações. Na primeira, todo o CSS foi reescrito com BEM, sem seletores de ID. Na segunda, o estilo foi dividido em partials SASS (_variaveis, _mixins, _base, _layout, _componentes) importados com @use e compilados via Node.js. O resultado é um visual 3D interativo com botão de tema e um CSS fácil de manter.',
      en: 'The project started as an agency page in HTML and CSS and went through two refactors. In the first, all the CSS was rewritten with BEM, with no ID selectors. In the second, the styles were split into SASS partials (_variaveis, _mixins, _base, _layout, _componentes) imported with @use and compiled via Node.js. The result is an interactive 3D look with a theme switch and easy-to-maintain CSS.',
    },
    destaques: [
      { pt: 'Classes BEM, sem seletores de ID', en: 'BEM classes, no ID selectors' },
      { pt: 'Partials SASS com @use, variáveis e mixins', en: 'SASS partials with @use, variables and mixins' },
      { pt: 'Compilação via scripts Node.js', en: 'Compiled via Node.js scripts' },
      { pt: 'Visual 3D interativo com alternância de tema', en: 'Interactive 3D look with theme switching' },
    ],
    tecnologias: ['SASS', 'BEM', 'HTML', 'CSS', 'JavaScript'],
    imagens: [
      {
        src: { pt: 'projetos/nova-dimensao-capa.svg', en: 'projetos/nova-dimensao-capa-en.svg' },
        alt: { pt: 'Página inicial da Nova Dimensão Web', en: 'Nova Dimensão Web home page' },
      },
      {
        src: { pt: 'projetos/nova-dimensao-detalhe.svg', en: 'projetos/nova-dimensao-detalhe-en.svg' },
        alt: { pt: 'Estrutura de partials SASS do projeto', en: "The project's SASS partials structure" },
      },
    ],
    repositorio: `${GITHUB}/agencia-criativa-web-v1`,
    demo: null,
  },
  {
    id: 'estilo-livre',
    titulo: 'Estilo Livre',
    subtitulo: {
      pt: 'Barbearia com Bootstrap e otimização de performance',
      en: 'Barbershop site with Bootstrap and performance optimization',
    },
    categoria: 'css',
    ano: 2026,
    resumo: {
      pt: 'Site de barbearia feito com Bootstrap e depois otimizado com base em relatórios do Lighthouse (antes e depois).',
      en: 'A barbershop website built with Bootstrap and then optimized based on Lighthouse reports (before and after).',
    },
    descricao: {
      pt: 'A Estilo Livre é uma barbearia fictícia com seções de início, sobre, serviços, depoimentos e contato, construída com o grid e os componentes do Bootstrap. Numa segunda etapa o site virou estudo de performance: imagens convertidas para WebP/AVIF com lazy loading, CSS e JS minificados, código morto removido e bibliotecas mais enxutas. Os relatórios do Lighthouse de antes e depois estão documentados no README.',
      en: 'Estilo Livre is a fictional barbershop with home, about, services, testimonials and contact sections, built with the Bootstrap grid and components. In a second stage the site became a performance study: images converted to WebP/AVIF with lazy loading, minified CSS and JS, dead code removed and leaner libraries. The before and after Lighthouse reports are documented in the README.',
    },
    destaques: [
      {
        pt: 'Layout responsivo com grid e componentes do Bootstrap',
        en: 'Responsive layout with the Bootstrap grid and components',
      },
      { pt: 'Imagens em WebP/AVIF com lazy loading', en: 'WebP/AVIF images with lazy loading' },
      { pt: 'Minificação e remoção de código morto', en: 'Minification and dead code removal' },
      {
        pt: 'Comparativo Lighthouse antes × depois no README',
        en: 'Before × after Lighthouse comparison in the README',
      },
    ],
    tecnologias: ['Bootstrap', 'Lighthouse', 'Performance', 'HTML', 'CSS'],
    imagens: [
      {
        src: { pt: 'projetos/estilo-livre-capa.svg', en: 'projetos/estilo-livre-capa-en.svg' },
        alt: { pt: 'Página inicial da barbearia Estilo Livre', en: 'Estilo Livre barbershop home page' },
      },
      {
        src: { pt: 'projetos/estilo-livre-detalhe.svg', en: 'projetos/estilo-livre-detalhe-en.svg' },
        alt: {
          pt: 'Notas do Lighthouse antes e depois da otimização',
          en: 'Lighthouse scores before and after optimization',
        },
      },
    ],
    repositorio: `${GITHUB}/barbearia-performance`,
    demo: null,
  },
];

/** Categorias do filtro, na ordem em que aparecem. "todos" mostra tudo. */
export const categorias = [
  { id: 'todos', rotulo: { pt: 'Todos', en: 'All' } },
  { id: 'ia', rotulo: { pt: 'IA & Back-end', en: 'AI & Back end' } },
  { id: 'react', rotulo: 'React' },
  { id: 'nextjs', rotulo: 'Next.js' },
  { id: 'css', rotulo: 'CSS & Layout' },
  { id: 'qualidade', rotulo: { pt: 'Qualidade', en: 'Quality' } },
];
