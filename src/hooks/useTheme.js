import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

/** Acesso ao tema atual e à função que alterna entre claro e escuro. */
export function useTheme() {
  const contexto = useContext(ThemeContext);
  if (!contexto) {
    throw new Error('useTheme precisa ser usado dentro de <ThemeProvider>.');
  }
  return contexto;
}
