import styles from './Button.module.css';

/**
 * Botão reutilizável. Vira <a> quando recebe "href" e <button> caso contrário,
 * mantendo o mesmo visual nos dois casos.
 *
 * @param {'primario'|'secundario'|'fantasma'} variante
 * @param {boolean} externo - abre o link em nova aba com rel seguro
 */
export default function Button({
  variante = 'primario',
  href,
  externo = false,
  className = '',
  children,
  ...resto
}) {
  const classes = `${styles.botao} ${styles[variante]} ${className}`.trim();

  if (href) {
    const atributosExternos = externo ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={href} className={classes} {...atributosExternos} {...resto}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...resto}>
      {children}
    </button>
  );
}
