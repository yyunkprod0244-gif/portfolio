import { useEffect, useState } from 'react';

/**
 * Descobre qual seção está visível no momento ("scroll spy"),
 * para destacar o link correspondente no menu.
 *
 * @param {string[]} ids - ids das <section> observadas, na ordem da página
 * @returns {string} id da seção ativa
 */
export function useActiveSection(ids) {
  const [ativa, setAtiva] = useState(ids[0]);
  const chave = ids.join('|'); // dependência estável mesmo se o array for recriado

  useEffect(() => {
    const elementos = chave
      .split('|')
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    // A "linha de leitura" fica a ~35% do topo da tela: a seção que a cruza é a ativa.
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) setAtiva(entrada.target.id);
        });
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );

    elementos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [chave]);

  return ativa;
}
