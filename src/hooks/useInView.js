import { useEffect, useRef, useState } from 'react';

/**
 * Retorna [ref, visivel]. "visivel" vira true na primeira vez que o elemento
 * entra na tela e não volta mais a false (animação de entrada única).
 */
export function useInView(opcoes = { threshold: 0.15 }) {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(false);
  const { threshold, rootMargin } = opcoes;

  useEffect(() => {
    const el = ref.current;
    if (!el || visivel) return;

    if (!('IntersectionObserver' in window)) {
      setVisivel(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visivel, threshold, rootMargin]);

  return [ref, visivel];
}
