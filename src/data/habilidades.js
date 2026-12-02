/**
 * Habilidades agrupadas por área.
 * Cada item é comparado com as tecnologias dos projetos para mostrar em quantos
 * projetos ele foi usado — por isso use exatamente o mesmo texto (ou o mesmo
 * { pt, en }) que aparece em projetos.js.
 */
export const gruposDeHabilidades = [
  {
    id: 'fundamentos',
    titulo: { pt: 'Fundamentos', en: 'Fundamentals' },
    descricao: {
      pt: 'A base de tudo: semântica, estilo e lógica no navegador.',
      en: 'The foundation: semantics, styling and logic in the browser.',
    },
    itens: ['HTML', 'CSS', 'JavaScript', 'TypeScript', { pt: 'Responsividade', en: 'Responsive design' }],
  },
  {
    id: 'estilizacao',
    titulo: { pt: 'Estilização', en: 'Styling' },
    descricao: {
      pt: 'CSS organizado, escalável e fácil de manter.',
      en: 'Organized, scalable and maintainable CSS.',
    },
    itens: ['SASS', 'BEM', 'Bootstrap', 'CSS Modules'],
  },
  {
    id: 'react',
    titulo: 'React & Next.js',
    descricao: {
      pt: 'Componentização, estado e arquitetura de aplicações.',
      en: 'Components, state and application architecture.',
    },
    itens: ['React', 'Hooks', 'Context API', 'useMemo', 'Next.js', 'Module Federation'],
  },
  {
    id: 'backend-ia',
    titulo: { pt: 'Back-end & IA', en: 'Back end & AI' },
    descricao: {
      pt: 'O novo capítulo: servidor, dados e agentes de IA.',
      en: 'The new chapter: servers, data and AI agents.',
    },
    itens: ['Python', 'Node.js', { pt: 'IA', en: 'AI' }, 'Claude API', 'Three.js', 'FFmpeg'],
  },
  {
    id: 'qualidade',
    titulo: { pt: 'Qualidade & Entrega', en: 'Quality & Delivery' },
    descricao: {
      pt: 'Testar, medir e publicar com confiança.',
      en: 'Test, measure and ship with confidence.',
    },
    itens: ['Jest', 'Testing Library', 'Lighthouse', 'GitHub Actions', 'Vite', 'Git & GitHub'],
  },
];

/** Competências que não são uma ferramenta específica. */
export const competencias = [
  {
    titulo: { pt: 'Componentização', en: 'Component design' },
    texto: {
      pt: 'Quebrar interfaces em peças reutilizáveis, com props claras e responsabilidade única.',
      en: 'Breaking interfaces into reusable pieces with clear props and a single responsibility.',
    },
  },
  {
    titulo: { pt: 'Performance web', en: 'Web performance' },
    texto: {
      pt: 'Medir com Lighthouse antes de otimizar: imagens modernas, lazy loading, menos JavaScript.',
      en: 'Measuring with Lighthouse before optimizing: modern images, lazy loading, less JavaScript.',
    },
  },
  {
    titulo: { pt: 'Código testável', en: 'Testable code' },
    texto: {
      pt: 'Separar regra de negócio em hooks e cobrir comportamento com testes automatizados.',
      en: 'Moving business logic into hooks and covering behavior with automated tests.',
    },
  },
  {
    titulo: { pt: 'Entrega contínua', en: 'Continuous delivery' },
    texto: {
      pt: 'Pipelines que validam cada push e publicam sem passos manuais.',
      en: 'Pipelines that validate every push and deploy with no manual steps.',
    },
  },
];
