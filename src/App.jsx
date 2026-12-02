import Header from './components/layout/Header/Header';
import Footer from './components/layout/Footer/Footer';
import Hero from './components/sections/Hero/Hero';
import About from './components/sections/About/About';
import Projects from './components/sections/Projects/Projects';
import Skills from './components/sections/Skills/Skills';
import Contact from './components/sections/Contact/Contact';
import { useLanguage } from './hooks/useLanguage';

/**
 * Página única dividida em seções. A navegação é feita por âncoras (#id),
 * o que funciona em qualquer hospedagem estática sem configurar rotas.
 */
export default function App() {
  const { t } = useLanguage();

  return (
    <>
      <a className="pular-conteudo" href="#conteudo">
        {t.pularConteudo}
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
