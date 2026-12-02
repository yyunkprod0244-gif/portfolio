import { useLanguage } from '../../../hooks/useLanguage';
import styles from './LanguageToggle.module.css';

/** Interruptor de idioma português/inglês, no mesmo formato do botão de tema. */
export default function LanguageToggle() {
  const { idioma, alternarIdioma, t } = useLanguage();

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={alternarIdioma}
      aria-label={t.idioma.rotulo}
      title={t.idioma.titulo}
    >
      <span className={`${styles.opcao} ${idioma === 'pt' ? styles.ativo : ''}`} lang="pt-BR">
        PT
      </span>
      <span className={`${styles.opcao} ${idioma === 'en' ? styles.ativo : ''}`} lang="en">
        EN
      </span>
      <span className={styles.bolinha} data-idioma={idioma} aria-hidden="true" />
    </button>
  );
}
