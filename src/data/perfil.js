/**
 * Dados pessoais exibidos em "Início", "Sobre Mim" e "Contato".
 * Para atualizar o portfólio, edite apenas este arquivo — os componentes leem daqui.
 * Textos traduzíveis são escritos como { pt: '...', en: '...' }.
 */
export const perfil = {
  nome: 'Douglas Henrique',
  iniciais: 'DH',
  cargo: { pt: 'Desenvolvedor Full Stack em formação', en: 'Full Stack Developer in training' },
  // Foto: usa o avatar do GitHub. Para usar outra, coloque "foto.jpg" em /public
  // e troque por './foto.jpg'.
  foto: 'https://github.com/yyunkprod0244-gif.png',
  localizacao: { pt: 'Brasil', en: 'Brazil' },
  disponibilidade: {
    pt: 'Aberto a vagas de estágio e júnior',
    en: 'Open to internship and junior roles',
  },

  resumo: {
    pt: 'Construo interfaces rápidas, acessíveis e bem testadas em React e Next.js, e agora estou levando isso para o back-end com Python, sempre com a IA como ferramenta de trabalho.',
    en: "I build fast, accessible, well-tested interfaces with React and Next.js, and I'm now taking that to the back end with Python, always using AI as a working tool.",
  },

  sobre: [
    {
      pt: 'Sou desenvolvedor em formação no curso Full Stack Python da EBAC. Minha trilha começou no HTML e CSS puros e passou por Bootstrap, SASS com BEM, React, Next.js, testes automatizados e CI/CD. Agora estou dando os primeiros passos no back-end com Python.',
      en: "I'm a developer in training in EBAC's Full Stack Python program. My path started with plain HTML and CSS and went through Bootstrap, SASS with BEM, React, Next.js, automated testing and CI/CD. Now I'm taking my first steps in the back end with Python.",
    },
    {
      pt: 'Também estudo e uso inteligência artificial no dia a dia: concluí os cursos de IA da EBAC e construo projetos com agentes, como a Torre Atlas, uma empresa em 3D tocada por agentes de IA.',
      en: "I also study and use artificial intelligence every day: I've completed EBAC's AI courses and I build projects with agents, such as Atlas Tower, a 3D company run by AI agents.",
    },
    {
      pt: 'Gosto de interfaces que têm personalidade (temas, profundidade, microinterações) sem abrir mão do que não aparece: componentes reutilizáveis, código legível, performance medida no Lighthouse e testes que garantem que tudo continua funcionando.',
      en: "I like interfaces with personality (themes, depth, micro-interactions) without giving up what you don't see: reusable components, readable code, performance measured with Lighthouse and tests that keep everything working.",
    },
  ],

  /** Cursos da EBAC. status: 'concluido' | 'cursando' */
  formacao: [
    {
      id: 'full-stack',
      curso: 'Full Stack Python',
      detalhe: {
        pt: 'Módulo Front-End quase concluído e Back-end Python em andamento',
        en: 'Front-End module almost done and Python Back-End in progress',
      },
      status: 'cursando',
    },
    { id: 'ebac-ai', curso: 'EBAC.AI', status: 'concluido' },
    { id: 'ia', curso: { pt: 'Inteligência Artificial', en: 'Artificial Intelligence' }, status: 'concluido' },
    { id: 'intro', curso: { pt: 'Introdução à Programação', en: 'Introduction to Programming' }, status: 'concluido' },
  ],
  instituicao: {
    pt: 'EBAC · Escola Britânica de Artes Criativas e Tecnologia',
    en: 'EBAC · British School of Creative Arts and Technology',
  },

  idiomas: [
    { id: 'pt', idioma: { pt: 'Português', en: 'Portuguese' }, nivel: { pt: 'Nativo', en: 'Native' } },
    {
      id: 'en',
      idioma: { pt: 'Inglês', en: 'English' },
      nivel: { pt: 'Intermediário', en: 'Intermediate' },
      detalhe: {
        pt: 'Leio, escrevo e entendo bem; praticando a conversação',
        en: 'Good reading, writing and listening; practicing conversation',
      },
    },
  ],

  /** Fora do código. */
  hobbies: [
    {
      icone: 'musica',
      titulo: { pt: 'Produtor musical e beatmaker', en: 'Music producer and beatmaker' },
      texto: {
        pt: 'Produzo beats e instrumentais como yyunkprod. Os beats estão no BeatStars.',
        en: 'I produce beats and instrumentals as yyunkprod. The beats are on BeatStars.',
      },
      link: {
        rotulo: { pt: 'Ouvir no BeatStars', en: 'Listen on BeatStars' },
        href: 'https://www.beatstars.com/yyunkprod',
      },
    },
    {
      icone: 'controle',
      titulo: 'Video games',
      texto: {
        pt: 'Meu passatempo favorito para descansar a cabeça depois do código.',
        en: 'My favorite way to unwind after coding.',
      },
    },
  ],

  contato: {
    email: 'yyunkprod0244@gmail.com',
    github: 'https://github.com/yyunkprod0244-gif',
    linkedin: 'https://www.linkedin.com/in/douglas-santos-2a306b385/',
    instagram: 'https://www.instagram.com/yyunk_prod/',
    beatstars: 'https://www.beatstars.com/yyunkprod',
  },
};
