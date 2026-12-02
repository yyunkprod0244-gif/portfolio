import { perfil } from '../../../data/perfil';
import { useLanguage } from '../../../hooks/useLanguage';
import styles from './Footer.module.css';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.conteudo}`}>
        <p>© 2026 {perfil.nome}</p>
        <p className={styles.stack}>{t.footer.feitoCom}</p>
        <a href="#inicio" className={styles.topo}>
          {t.footer.voltarTopo}
        </a>
      </div>
    </footer>
  );
}
