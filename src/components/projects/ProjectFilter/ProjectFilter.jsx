import styles from './ProjectFilter.module.css';

/**
 * Filtro de projetos por categoria.
 * @param {string[]} categorias
 * @param {string} ativa
 * @param {(categoria: string) => void} aoSelecionar
 * @param {Record<string, number>} contagem - quantidade de projetos por categoria
 */
export default function ProjectFilter({ categorias, ativa, aoSelecionar, contagem }) {
  return (
    <div className={styles.filtro} role="group" aria-label="Filtrar projetos por categoria">
      {categorias.map((categoria) => (
        <button
          key={categoria}
          type="button"
          className={`${styles.opcao} ${ativa === categoria ? styles.ativa : ''}`}
          aria-pressed={ativa === categoria}
          onClick={() => aoSelecionar(categoria)}
        >
          {categoria}
          <span className={styles.contagem}>{contagem[categoria] ?? 0}</span>
        </button>
      ))}
    </div>
  );
}
