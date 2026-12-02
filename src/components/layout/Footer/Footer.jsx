import { perfil } from '../../../data/perfil';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.conteudo}`}>
        <p>© 2026 {perfil.nome}</p>
        <p className={styles.stack}>Feito com React, Vite e CSS Modules</p>
        <a href="#inicio" className={styles.topo}>
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  );
}
