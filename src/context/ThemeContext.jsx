import { createContext, useCallback, useEffect, useMemo, useState } from 'react';

const CHAVE = 'portfolio-tema';

// eslint-disable-next-line react-refresh/only-export-components
export const ThemeContext = createContext(null);

/** Lê o tema que o script do index.html já aplicou (evita divergência na 1ª renderização). */
function temaInicial() {
  return document.documentElement.dataset.tema === 'claro' ? 'claro' : 'escuro';
}

/**
 * Provedor de tema: guarda "escuro" | "claro", reflete no atributo
 * data-tema do <html> (as variáveis CSS mudam a partir dele) e persiste no localStorage.
 */
export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(temaInicial);

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', tema === 'escuro' ? '#0d0b14' : '#f7f5fb');
    try {
      localStorage.setItem(CHAVE, tema);
    } catch {
      /* navegação privada pode bloquear o storage — o tema só não é lembrado */
    }
  }, [tema]);

  const alternarTema = useCallback(() => {
    setTema((atual) => (atual === 'escuro' ? 'claro' : 'escuro'));
  }, []);

  // useMemo evita que todos os consumidores re-renderizem sem necessidade
  const valor = useMemo(() => ({ tema, alternarTema }), [tema, alternarTema]);

  return <ThemeContext.Provider value={valor}>{children}</ThemeContext.Provider>;
}
