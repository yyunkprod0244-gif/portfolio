import styles from './Tag.module.css';

/** Etiqueta de tecnologia. "destaque" usa a cor de acento do tema. */
export default function Tag({ children, destaque = false }) {
  return <span className={`${styles.tag} ${destaque ? styles.destaque : ''}`}>{children}</span>;
}
