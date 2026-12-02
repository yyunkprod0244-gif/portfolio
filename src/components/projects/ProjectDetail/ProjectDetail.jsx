import { useState } from 'react';
import Tag from '../../ui/Tag/Tag';
import Button from '../../ui/Button/Button';
import Icon from '../../ui/Icon/Icon';
import styles from './ProjectDetail.module.css';

/**
 * Conteúdo da modal de projeto: galeria de imagens, descrição completa,
 * destaques técnicos, tecnologias e links.
 */
export default function ProjectDetail({ projeto }) {
  const [atual, setAtual] = useState(0);
  const {
    titulo,
    subtitulo,
    descricao,
    destaques,
    tecnologias,
    imagens,
    repositorio,
    demo,
    ano,
    categoria,
    emAndamento,
  } = projeto;
  const total = imagens.length;
  const imagem = imagens[atual];

  const irPara = (passo) => setAtual((i) => (i + passo + total) % total);

  return (
    <article className={styles.detalhe}>
      {/* ---------- Galeria ---------- */}
      <div className={styles.galeria}>
        <figure className={styles.palco}>
          {/* key força a animação de troca a cada imagem */}
          <img key={imagem.src} src={imagem.src} alt={imagem.alt} width="1200" height="750" />
          <figcaption className="sr-only">{imagem.alt}</figcaption>

          {total > 1 && (
            <>
              <button
                type="button"
                className={`${styles.navegar} ${styles.anterior}`}
                onClick={() => irPara(-1)}
                aria-label="Imagem anterior"
              >
                <Icon nome="anterior" tamanho={20} />
              </button>
              <button
                type="button"
                className={`${styles.navegar} ${styles.proximo}`}
                onClick={() => irPara(1)}
                aria-label="Próxima imagem"
              >
                <Icon nome="proximo" tamanho={20} />
              </button>
            </>
          )}
        </figure>

        {total > 1 && (
          <div className={styles.miniaturas}>
            {imagens.map((img, i) => (
              <button
                key={img.src}
                type="button"
                className={`${styles.miniatura} ${i === atual ? styles.miniaturaAtiva : ''}`}
                onClick={() => setAtual(i)}
                aria-label={`Ver imagem ${i + 1} de ${total}: ${img.alt}`}
                aria-current={i === atual ? 'true' : undefined}
              >
                <img src={img.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ---------- Informações ---------- */}
      <div className={styles.info}>
        <p className={styles.meta}>
          {categoria} · {ano}
          {emAndamento && <span className={styles.selo}>Em desenvolvimento</span>}
        </p>
        <h2 className={styles.titulo}>{titulo}</h2>
        <p className={styles.subtitulo}>{subtitulo}</p>

        <div className={styles.colunas}>
          <div>
            <h3 className={styles.rotulo}>Sobre o projeto</h3>
            <p className={styles.descricao}>{descricao}</p>
          </div>

          <div>
            <h3 className={styles.rotulo}>Destaques técnicos</h3>
            <ul className={styles.destaques}>
              {destaques.map((item) => (
                <li key={item}>
                  <Icon nome="check" tamanho={18} />
                  {item}
                </li>
              ))}
            </ul>

            <h3 className={styles.rotulo}>Tecnologias</h3>
            <ul className={styles.tags}>
              {tecnologias.map((tec) => (
                <li key={tec}>
                  <Tag destaque>{tec}</Tag>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {(repositorio || demo) && (
          <div className={styles.acoes}>
            {repositorio && (
              <Button href={repositorio} externo variante={demo ? 'secundario' : 'primario'}>
                <Icon nome="github" tamanho={18} /> Ver código
              </Button>
            )}
            {demo && (
              <Button href={demo} externo>
                Ver demonstração <Icon nome="externo" tamanho={18} />
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
