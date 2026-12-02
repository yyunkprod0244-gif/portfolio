import { useState } from 'react';
import { useLanguage } from '../../../hooks/useLanguage';
import styles from './Avatar.module.css';

/** Foto de perfil com fallback para as iniciais caso a imagem não carregue. */
export default function Avatar({ src, nome, iniciais, tamanho = 160 }) {
  const [falhou, setFalhou] = useState(false);
  const { t } = useLanguage();

  return (
    <div className={styles.moldura} style={{ '--tamanho': `${tamanho}px` }}>
      {src && !falhou ? (
        <img
          className={styles.foto}
          src={src}
          alt={t.ui.fotoDe(nome)}
          width={tamanho}
          height={tamanho}
          loading="lazy"
          onError={() => setFalhou(true)}
        />
      ) : (
        <span className={styles.iniciais} role="img" aria-label={t.ui.iniciaisDe(nome)}>
          {iniciais}
        </span>
      )}
    </div>
  );
}
