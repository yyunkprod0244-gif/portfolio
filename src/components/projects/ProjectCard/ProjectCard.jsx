import { memo } from 'react';
import Tag from '../../ui/Tag/Tag';
import Icon from '../../ui/Icon/Icon';
import { useLanguage } from '../../../hooks/useLanguage';
import styles from './ProjectCard.module.css';

const MAX_TAGS = 4;

/**
 * Card de projeto. Memorizado com React.memo: ao trocar o filtro,
 * apenas os cards que entram/saem são renderizados de novo.
 */
function ProjectCard({ projeto, categoria, indice, aoAbrir }) {
  const { t } = useLanguage();
  const { id, titulo, subtitulo, resumo, tecnologias, imagens, repositorio, demo, emAndamento } = projeto;
  const capa = imagens[0];
  const tagsExtras = tecnologias.length - MAX_TAGS;

  return (
    <article className={styles.card} aria-labelledby={`card-${id}`}>
      <button
        type="button"
        className={styles.capa}
        onClick={() => aoAbrir(projeto)}
        aria-label={t.projetos.verDetalhesDe(titulo)}
      >
        <img src={capa.src} alt={capa.alt} loading="lazy" width="800" height="500" />
        {emAndamento && <span className={styles.selo}>{t.projetos.emDesenvolvimento}</span>}
        <span className={styles.capaAcao} aria-hidden="true">
          {t.projetos.verDetalhes} <Icon nome="seta" tamanho={16} />
        </span>
      </button>

      <div className={styles.corpo}>
        <p className={styles.meta}>
          <span>{String(indice + 1).padStart(2, '0')}</span>
          <span>{categoria}</span>
        </p>
        <h3 id={`card-${id}`} className={styles.titulo}>
          {titulo}
        </h3>
        <p className={styles.subtitulo}>{subtitulo}</p>
        <p className={styles.resumo}>{resumo}</p>

        <ul className={styles.tags} aria-label={t.projetos.tecnologias}>
          {tecnologias.slice(0, MAX_TAGS).map((tec) => (
            <li key={tec}>
              <Tag>{tec}</Tag>
            </li>
          ))}
          {tagsExtras > 0 && (
            <li>
              <Tag>+{tagsExtras}</Tag>
            </li>
          )}
        </ul>

        <div className={styles.rodape}>
          <button type="button" className={styles.detalhes} onClick={() => aoAbrir(projeto)}>
            {t.projetos.detalhes} <Icon nome="seta" tamanho={16} />
          </button>
          <div className={styles.links}>
            {demo && (
              <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={t.projetos.demoDe(titulo)}>
                <Icon nome="externo" tamanho={18} />
              </a>
            )}
            {repositorio && (
              <a
                href={repositorio}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.projetos.repoDe(titulo)}
              >
                <Icon nome="github" tamanho={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default memo(ProjectCard);
