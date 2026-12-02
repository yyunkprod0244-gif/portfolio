/**
 * Dados pessoais exibidos em "Início", "Sobre Mim" e "Contato".
 * Para atualizar o portfólio, edite apenas este arquivo — os componentes leem daqui.
 */
export const perfil = {
  nome: 'Douglas Henrique',
  iniciais: 'DH',
  cargo: 'Desenvolvedor Full Stack em formação',
  // Foto: usa o avatar do GitHub. Para usar outra, coloque "foto.jpg" em /public
  // e troque por './foto.jpg'.
  foto: 'https://github.com/yyunkprod0244-gif.png',
  localizacao: 'Brasil',
  disponibilidade: 'Aberto a vagas de estágio e júnior',

  resumo:
    'Construo interfaces rápidas, acessíveis e bem testadas em React e Next.js, e agora estou levando isso para o back-end com Python, sempre com a IA como ferramenta de trabalho.',

  sobre: [
    'Sou desenvolvedor em formação no curso Full Stack Python da EBAC. Minha trilha começou no HTML e CSS puros e passou por Bootstrap, SASS com BEM, React, Next.js, testes automatizados e CI/CD. Agora estou dando os primeiros passos no back-end com Python.',
    'Também estudo e uso inteligência artificial no dia a dia: concluí os cursos de IA da EBAC e construo projetos com agentes, como a Torre Atlas, uma empresa em 3D tocada por agentes de IA.',
    'Gosto de interfaces que têm personalidade (temas, profundidade, microinterações) sem abrir mão do que não aparece: componentes reutilizáveis, código legível, performance medida no Lighthouse e testes que garantem que tudo continua funcionando.',
  ],

  /** Cursos da EBAC. status: 'concluido' | 'cursando' */
  formacao: [
    { curso: 'Full Stack Python', detalhe: 'Módulo Front-End quase concluído e Back-end Python em andamento', status: 'cursando' },
    { curso: 'EBAC.AI', status: 'concluido' },
    { curso: 'Inteligência Artificial', status: 'concluido' },
    { curso: 'Introdução à Programação', status: 'concluido' },
  ],
  instituicao: 'EBAC · Escola Britânica de Artes Criativas e Tecnologia',

  idiomas: [
    { idioma: 'Português', nivel: 'Nativo' },
    {
      idioma: 'Inglês',
      nivel: 'Intermediário',
      detalhe: 'Leio, escrevo e entendo bem; praticando a conversação',
    },
  ],

  /** Fora do código. */
  hobbies: [
    {
      icone: 'musica',
      titulo: 'Produtor musical e beatmaker',
      texto: 'Produzo beats e instrumentais como yyunkprod. Os beats estão no BeatStars.',
      link: { rotulo: 'Ouvir no BeatStars', href: 'https://www.beatstars.com/yyunkprod' },
    },
    {
      icone: 'controle',
      titulo: 'Video games',
      texto: 'Meu passatempo favorito, e às vezes vira projeto, como os cortes de GTA 6.',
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
