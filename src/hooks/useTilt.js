import { useCallback, useRef } from 'react';

const reduzirMovimento = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Efeito de inclinação 3D que segue o ponteiro.
 * Escreve as variáveis CSS --rx e --ry no elemento; o CSS decide como usá-las.
 * Não causa re-renderização (atualiza o DOM direto via ref).
 *
 * @param {number} intensidade - inclinação máxima em graus
 */
export function useTilt(intensidade = 12) {
  const ref = useRef(null);
  const quadro = useRef(0);

  const onPointerMove = useCallback(
    (evento) => {
      const el = ref.current;
      if (!el || evento.pointerType === 'touch' || reduzirMovimento()) return;

      const { left, top, width, height } = el.getBoundingClientRect();
      const x = (evento.clientX - left) / width - 0.5; // -0.5 a 0.5
      const y = (evento.clientY - top) / height - 0.5;

      cancelAnimationFrame(quadro.current);
      quadro.current = requestAnimationFrame(() => {
        el.style.setProperty('--ry', `${(x * intensidade).toFixed(2)}deg`);
        el.style.setProperty('--rx', `${(-y * intensidade).toFixed(2)}deg`);
      });
    },
    [intensidade],
  );

  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(quadro.current);
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  }, []);

  return { ref, onPointerMove, onPointerLeave };
}
