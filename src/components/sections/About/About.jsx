import { perfil } from '../../../data/perfil';
import { projetos } from '../../../data/projetos';
import Section from '../../ui/Section/Section';
import Reveal from '../../ui/Reveal/Reveal';
import Avatar from '../../ui/Avatar/Avatar';
import Icon from '../../ui/Icon/Icon';
import styles from './About.module.css';

// Números calculados a partir dos dados — nunca ficam desatualizados
const totalTecnologias = new Set(projetos.flatMap((p) => p.tecnologias)).size;
const NUMEROS = [
  { valor: projetos.length, rotulo: 'projetos no portfólio' },
  { valor: totalTecnologias, rotulo: 'tecnologias aplicadas' },
  { valor: new Set(projetos.map((p) => p.categoria)).size, rotulo: 'áreas de atuação' },
];

/** Monta a lista de contatos ignorando os que não foram preenchidos em perfil.js. */
function linksDeContato({ email, github, linkedin, instagram, beatstars }) {
  return [
    email && { icone: 'email', rotulo: email, href: `mailto:${email}` },
    github && { icone: 'github', rotulo: github.replace('https://', ''), href: github, externo: true },
    linkedin && { icone: 'linkedin', rotulo: 'LinkedIn', href: linkedin, externo: true },
    instagram && { icone: 'instagram', rotulo: 'Instagram', href: instagram, externo: true },
    beatstars && { icone: 'musica', rotulo: 'BeatStars', href: beatstars, externo: true },
  ].filter(Boolean);
}

export default function About() {
  const contatos = linksDeContato(perfil.contato);

  return (
    <Section
      id="sobre"
      numero="01"
      rotulo="Sobre mim"
      titulo="Do HTML puro ao back-end."
    >
      <div className={styles.grade}>
        <Reveal as="aside" className={styles.cartao}>
          <Avatar src={perfil.foto} nome={perfil.nome} iniciais={perfil.iniciais} tamanho={132} />
          <div>
            <h3 className={styles.nome}>{perfil.nome}</h3>
            <p className={styles.cargo}>{perfil.cargo}</p>
          </div>

          <ul className={styles.contatos}>
            <li>
              <Icon nome="local" tamanho={18} />
              <span>{perfil.localizacao}</span>
            </li>
            {contatos.map(({ icone, rotulo, href, externo }) => (
              <li key={icone}>
                <Icon nome={icone} tamanho={18} />
                <a
                  href={href}
                  {...(externo && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {rotulo}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className={styles.texto}>
          {perfil.sobre.map((paragrafo, i) => (
            <Reveal as="p" key={i} atraso={i * 80} className={i === 0 ? styles.lead : undefined}>
              {paragrafo}
            </Reveal>
          ))}

          <dl className={styles.numeros}>
            {NUMEROS.map(({ valor, rotulo }, i) => (
              <Reveal key={rotulo} atraso={200 + i * 80} className={styles.numero}>
                <dt className="sr-only">{rotulo}</dt>
                <dd className={`texto-degrade ${styles.valor}`}>{valor}</dd>
                <dd className={styles.rotulo} aria-hidden="true">
                  {rotulo}
                </dd>
              </Reveal>
            ))}
          </dl>

          <div className={styles.blocos}>
            <Reveal as="section" atraso={120} className={styles.bloco} aria-labelledby="formacao-titulo">
              <h3 id="formacao-titulo" className={styles.blocoTitulo}>
                <Icon nome="livro" tamanho={18} /> Formação
              </h3>
              <p className={styles.instituicao}>{perfil.instituicao}</p>
              <ul className={styles.cursos}>
                {perfil.formacao.map(({ curso, detalhe, status }) => (
                  <li key={curso}>
                    <div>
                      <strong>{curso}</strong>
                      {detalhe && <span className={styles.cursoDetalhe}>{detalhe}</span>}
                    </div>
                    <span className={status === 'concluido' ? styles.concluido : styles.cursando}>
                      {status === 'concluido' ? 'Concluído' : 'Cursando'}
                    </span>
                  </li>
                ))}
              </ul>

              <h3 className={`${styles.blocoTitulo} ${styles.subBloco}`}>
                <Icon nome="idioma" tamanho={18} /> Idiomas
              </h3>
              <ul className={styles.cursos}>
                {perfil.idiomas.map(({ idioma, nivel, detalhe }) => (
                  <li key={idioma}>
                    <div>
                      <strong>{idioma}</strong>
                      {detalhe && <span className={styles.cursoDetalhe}>{detalhe}</span>}
                    </div>
                    <span className={styles.cursando}>{nivel}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="section" atraso={200} className={styles.bloco} aria-labelledby="hobbies-titulo">
              <h3 id="hobbies-titulo" className={styles.blocoTitulo}>
                Fora do código
              </h3>
              <ul className={styles.hobbies}>
                {perfil.hobbies.map(({ icone, titulo, texto, link }) => (
                  <li key={titulo}>
                    <span className={styles.hobbyIcone}>
                      <Icon nome={icone} tamanho={20} />
                    </span>
                    <div>
                      <strong>{titulo}</strong>
                      <p>{texto}</p>
                      {link && (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className={styles.hobbyLink}>
                          {link.rotulo} <Icon nome="externo" tamanho={14} />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
