import { useInView } from '../../../hooks/useInView';
import styles from './Reveal.module.css';

/**
 * Faz o conteúdo surgir suavemente quando entra na tela.
 * @param {string} as - tag HTML a renderizar (div, li, header...)
 * @param {number} atraso - atraso da animação em ms (útil em listas)
 */
export default function Reveal({ as: Tag = 'div', atraso = 0, className = '', style, children, ...resto }) {
  const [ref, visivel] = useInView();

  return (
    <Tag
      ref={ref}
      className={`${styles.reveal} ${visivel ? styles.visivel : ''} ${className}`.trim()}
      style={{ ...style, transitionDelay: `${atraso}ms` }}
      {...resto}
    >
      {children}
    </Tag>
  );
}
