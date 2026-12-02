import { useContext, useMemo } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { perfil } from '../data/perfil';
import { projetos, categorias } from '../data/projetos';
import { gruposDeHabilidades, competencias } from '../data/habilidades';
import { secoes } from '../data/navegacao';

/** Idioma atual, função de alternar e os textos da interface (t). */
export function useLanguage() {
  const contexto = useContext(LanguageContext);
  if (!contexto) {
    throw new Error('useLanguage precisa ser usado dentro de <LanguageProvider>.');
  }
  return contexto;
}

/** Um valor traduzível é um objeto com exatamente as chaves "pt" e "en". */
function ehTraducao(valor) {
  if (!valor || typeof valor !== 'object' || Array.isArray(valor)) return false;
  const chaves = Object.keys(valor);
  return chaves.length === 2 && 'pt' in valor && 'en' in valor;
}

/** Percorre os dados trocando cada { pt, en } pelo texto do idioma escolhido. */
function localizar(valor, idioma) {
  if (ehTraducao(valor)) return valor[idioma];
  if (Array.isArray(valor)) return valor.map((item) => localizar(item, idioma));
  if (valor && typeof valor === 'object') {
    return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, localizar(v, idioma)]));
  }
  return valor;
}

const DADOS = { perfil, projetos, categorias, gruposDeHabilidades, competencias, secoes };

/** Conteúdo do portfólio (pasta data/) já no idioma atual. */
export function useConteudo() {
  const { idioma } = useLanguage();
  return useMemo(() => localizar(DADOS, idioma), [idioma]);
}
