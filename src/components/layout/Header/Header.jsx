import { useEffect, useState } from 'react';
import { secoes } from '../../../data/navegacao';
import { perfil } from '../../../data/perfil';
import { useActiveSection } from '../../../hooks/useActiveSection';
import ThemeToggle from '../../ui/ThemeToggle/ThemeToggle';
import Icon from '../../ui/Icon/Icon';
import styles from './Header.module.css';

const IDS = secoes.map((s) => s.id);

/** Cabeçalho fixo com navegação entre seções, destaque da seção ativa e menu mobile. */
export default function Header() {
  const ativa = useActiveSection(IDS);
  const [menuAberto, setMenuAberto] = useState(false);
  const [rolou, setRolou] = useState(false);

  // Dá fundo ao header assim que a página sai do topo
  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fecha o menu mobile com Esc ou ao voltar para o layout desktop
  useEffect(() => {
    if (!menuAberto) return;
    const onKey = (e) => e.key === 'Escape' && setMenuAberto(false);
    const media = window.matchMedia('(min-width: 861px)');
    const onMedia = (e) => e.matches && setMenuAberto(false);
    document.addEventListener('keydown', onKey);
    media.addEventListener('change', onMedia);
    return () => {
      document.removeEventListener('keydown', onKey);
      media.removeEventListener('change', onMedia);
    };
  }, [menuAberto]);

  return (
    <header className={`${styles.header} ${rolou || menuAberto ? styles.solido : ''}`}>
      <div className={`container ${styles.barra}`}>
        <a href="#inicio" className={styles.logo} aria-label={`${perfil.nome} — voltar ao início`}>
          <span className={styles.logoMarca}>{perfil.iniciais}</span>
          <span className={styles.logoNome}>{perfil.nome}</span>
        </a>

        <nav
          id="menu-principal"
          className={`${styles.nav} ${menuAberto ? styles.navAberto : ''}`}
          aria-label="Navegação principal"
        >
          <ul className={styles.lista}>
            {secoes.map(({ id, rotulo }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`${styles.link} ${ativa === id ? styles.ativo : ''}`}
                  aria-current={ativa === id ? 'true' : undefined}
                  onClick={() => setMenuAberto(false)}
                >
                  {rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.acoes}>
          <ThemeToggle />
          <button
            type="button"
            className={styles.hamburguer}
            onClick={() => setMenuAberto((v) => !v)}
            aria-expanded={menuAberto}
            aria-controls="menu-principal"
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          >
            <Icon nome={menuAberto ? 'fechar' : 'menu'} tamanho={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
