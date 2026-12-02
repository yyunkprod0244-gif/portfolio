import { useState } from 'react';
import styles from './Avatar.module.css';

/** Foto de perfil com fallback para as iniciais caso a imagem não carregue. */
export default function Avatar({ src, nome, iniciais, tamanho = 160 }) {
  const [falhou, setFalhou] = useState(false);

  return (
    <div className={styles.moldura} style={{ '--tamanho': `${tamanho}px` }}>
      {src && !falhou ? (
        <img
          className={styles.foto}
          src={src}
          alt={`Foto de ${nome}`}
          width={tamanho}
          height={tamanho}
          loading="lazy"
          onError={() => setFalhou(true)}
        />
      ) : (
        <span className={styles.iniciais} role="img" aria-label={`Iniciais de ${nome}`}>
          {iniciais}
        </span>
      )}
    </div>
  );
}
