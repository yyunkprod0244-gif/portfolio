import Reveal from '../Reveal/Reveal';
import styles from './Section.module.css';

/**
 * Estrutura comum a todas as seções: âncora, numeração, título e descrição.
 * Evita repetir o mesmo cabeçalho em Sobre, Projetos, Habilidades e Contato.
 */
export default function Section({ id, numero, rotulo, titulo, descricao, children }) {
  const idTitulo = `${id}-titulo`;

  return (
    <section id={id} className={styles.secao} aria-labelledby={idTitulo}>
      <div className="container">
        <Reveal as="header" className={styles.cabecalho}>
          <p className={styles.rotulo}>
            <span className={styles.numero}>{numero}</span>
            {rotulo}
          </p>
          <h2 id={idTitulo} className={styles.titulo}>
            {titulo}
          </h2>
          {descricao && <p className={styles.descricao}>{descricao}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
