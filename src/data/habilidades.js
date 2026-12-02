/**
 * Habilidades agrupadas por área.
 * O campo "nome" de cada tecnologia é comparado com as tecnologias dos projetos
 * para mostrar em quantos projetos ela foi usada.
 */
export const gruposDeHabilidades = [
  {
    id: 'fundamentos',
    titulo: 'Fundamentos',
    descricao: 'A base de tudo: semântica, estilo e lógica no navegador.',
    itens: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Responsividade'],
  },
  {
    id: 'estilizacao',
    titulo: 'Estilização',
    descricao: 'CSS organizado, escalável e fácil de manter.',
    itens: ['SASS', 'BEM', 'Bootstrap', 'CSS Modules'],
  },
  {
    id: 'react',
    titulo: 'React & Next.js',
    descricao: 'Componentização, estado e arquitetura de aplicações.',
    itens: ['React', 'Hooks', 'Context API', 'useMemo', 'Next.js', 'Module Federation'],
  },
  {
    id: 'backend-ia',
    titulo: 'Back-end & IA',
    descricao: 'O novo capítulo: servidor, dados e agentes de IA.',
    itens: ['Python', 'Node.js', 'IA', 'Claude API', 'Three.js', 'FFmpeg'],
  },
  {
    id: 'qualidade',
    titulo: 'Qualidade & Entrega',
    descricao: 'Testar, medir e publicar com confiança.',
    itens: ['Jest', 'Testing Library', 'Lighthouse', 'GitHub Actions', 'Vite', 'Git & GitHub'],
  },
];

/** Competências que não são uma ferramenta específica. */
export const competencias = [
  { titulo: 'Componentização', texto: 'Quebrar interfaces em peças reutilizáveis, com props claras e responsabilidade única.' },
  { titulo: 'Performance web', texto: 'Medir com Lighthouse antes de otimizar: imagens modernas, lazy loading, menos JavaScript.' },
  { titulo: 'Código testável', texto: 'Separar regra de negócio em hooks e cobrir comportamento com testes automatizados.' },
  { titulo: 'Entrega contínua', texto: 'Pipelines que validam cada push e publicam sem passos manuais.' },
];
