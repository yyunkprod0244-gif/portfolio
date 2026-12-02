import { useTheme } from '../../../hooks/useTheme';
import Icon from '../Icon/Icon';
import styles from './ThemeToggle.module.css';

/** Interruptor de tema claro/escuro. */
export default function ThemeToggle() {
  const { tema, alternarTema } = useTheme();
  const escuro = tema === 'escuro';

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={alternarTema}
      aria-label={escuro ? 'Ativar tema claro' : 'Ativar tema escuro'}
      title={escuro ? 'Tema claro' : 'Tema escuro'}
    >
      <span className={`${styles.icone} ${escuro ? styles.ativo : ''}`}>
        <Icon nome="lua" tamanho={16} />
      </span>
      <span className={`${styles.icone} ${!escuro ? styles.ativo : ''}`}>
        <Icon nome="sol" tamanho={16} />
      </span>
      <span className={styles.bolinha} data-tema={tema} aria-hidden="true" />
    </button>
  );
}
