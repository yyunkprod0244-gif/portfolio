import { useTheme } from '../../../hooks/useTheme';
import { useLanguage } from '../../../hooks/useLanguage';
import Icon from '../Icon/Icon';
import styles from './ThemeToggle.module.css';

/** Interruptor de tema claro/escuro. */
export default function ThemeToggle() {
  const { tema, alternarTema } = useTheme();
  const { t } = useLanguage();
  const escuro = tema === 'escuro';

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={alternarTema}
      aria-label={escuro ? t.tema.ativarClaro : t.tema.ativarEscuro}
      title={escuro ? t.tema.claro : t.tema.escuro}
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
