import { useLanguage } from '../../../hooks/useLanguage';
import styles from './ProjectFilter.module.css';

/**
 * Filtro de projetos por categoria.
 * @param {{ id: string, rotulo: string }[]} categorias
 * @param {string} ativa - id da categoria selecionada
 * @param {(id: string) => void} aoSelecionar
 * @param {Record<string, number>} contagem - quantidade de projetos por id de categoria
 */
export default function ProjectFilter({ categorias, ativa, aoSelecionar, contagem }) {
  const { t } = useLanguage();

  return (
    <div className={styles.filtro} role="group" aria-label={t.projetos.filtrar}>
      {categorias.map(({ id, rotulo }) => (
        <button
          key={id}
          type="button"
          className={`${styles.opcao} ${ativa === id ? styles.ativa : ''}`}
          aria-pressed={ativa === id}
          onClick={() => aoSelecionar(id)}
        >
          {rotulo}
          <span className={styles.contagem}>{contagem[id] ?? 0}</span>
        </button>
      ))}
    </div>
  );
}
