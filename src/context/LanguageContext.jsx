import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { textos } from '../i18n/textos';

const CHAVE = 'portfolio-idioma';

// eslint-disable-next-line react-refresh/only-export-components
export const LanguageContext = createContext(null);

/** Lê o idioma que o script do index.html já aplicou no <html lang>. */
function idiomaInicial() {
  return document.documentElement.lang.startsWith('en') ? 'en' : 'pt';
}

/**
 * Provedor de idioma: guarda "pt" | "en", reflete no atributo lang do <html>,
 * atualiza título/descrição da página e persiste no localStorage.
 */
export function LanguageProvider({ children }) {
  const [idioma, setIdioma] = useState(idiomaInicial);

  useEffect(() => {
    const { meta } = textos[idioma];
    document.documentElement.lang = idioma === 'en' ? 'en' : 'pt-BR';
    document.title = meta.titulo;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.descricao);
    try {
      localStorage.setItem(CHAVE, idioma);
    } catch {
      /* navegação privada pode bloquear o storage — o idioma só não é lembrado */
    }
  }, [idioma]);

  const alternarIdioma = useCallback(() => {
    setIdioma((atual) => (atual === 'pt' ? 'en' : 'pt'));
  }, []);

  const valor = useMemo(
    () => ({ idioma, alternarIdioma, t: textos[idioma] }),
    [idioma, alternarIdioma],
  );

  return <LanguageContext.Provider value={valor}>{children}</LanguageContext.Provider>;
}
