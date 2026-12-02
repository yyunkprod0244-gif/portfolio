import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Icon from '../Icon/Icon';
import { useLanguage } from '../../../hooks/useLanguage';
import styles from './Modal.module.css';

const FOCAVEIS =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/**
 * Janela modal acessível:
 *  - renderizada via portal no <body>
 *  - fecha com Esc, clique no fundo ou botão
 *  - prende o foco dentro dela (Tab circula) e devolve o foco ao fechar
 *  - trava a rolagem da página enquanto aberta
 */
export default function Modal({ aberto, aoFechar, titulo, children }) {
  const painelRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (!aberto) return;

    const focoAnterior = document.activeElement;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    painelRef.current?.focus();

    function handleKeyDown(evento) {
      if (evento.key === 'Escape') {
        aoFechar();
        return;
      }
      if (evento.key !== 'Tab' || !painelRef.current) return;

      const itens = [...painelRef.current.querySelectorAll(FOCAVEIS)];
      if (itens.length === 0) return;
      const primeiro = itens[0];
      const ultimo = itens[itens.length - 1];

      if (evento.shiftKey && document.activeElement === primeiro) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primeiro.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = overflowAnterior;
      focoAnterior?.focus?.();
    };
  }, [aberto, aoFechar]);

  if (!aberto) return null;

  return createPortal(
    <div className={styles.fundo} onMouseDown={aoFechar}>
      <div
        ref={painelRef}
        className={styles.painel}
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        tabIndex={-1}
        // Impede que o clique dentro do painel feche a modal
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button type="button" className={styles.fechar} onClick={aoFechar} aria-label={t.ui.fechar}>
          <Icon nome="fechar" tamanho={20} />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
