import { useConteudo, useLanguage } from '../../../hooks/useLanguage';
import { useTilt } from '../../../hooks/useTilt';
import Button from '../../ui/Button/Button';
import Icon from '../../ui/Icon/Icon';
import styles from './Hero.module.css';

// Chips que flutuam em profundidades diferentes ao redor do "editor"
const CHIPS = [
  { texto: 'React', classe: 'chip1' },
  { texto: 'Next.js', classe: 'chip2' },
  { texto: 'Python', classe: 'chip3' },
  { texto: { pt: 'IA', en: 'AI' }, classe: 'chip4' },
];

/** Página inicial: apresentação e resumo profissional. */
export default function Hero() {
  const tilt = useTilt(14);
  const { idioma, t } = useLanguage();
  const { perfil, projetos } = useConteudo();

  return (
    <section id="inicio" className={styles.hero} aria-labelledby="inicio-titulo">
      <div className={`container ${styles.grade}`}>
        <div className={styles.texto}>
          <p className={styles.disponivel}>
            <span className={styles.ponto} aria-hidden="true" />
            {perfil.disponibilidade}
          </p>

          <h1 id="inicio-titulo" className={styles.titulo}>
            {t.hero.ola(perfil.nome.split(' ')[0])}
            <span className={`texto-degrade ${styles.cargo}`}>{perfil.cargo}</span>
          </h1>

          <p className={styles.resumo}>{perfil.resumo}</p>

          <div className={styles.acoes}>
            <Button href="#projetos">
              {t.hero.verProjetos} <Icon nome="seta" tamanho={18} />
            </Button>
            <Button href="#contato" variante="secundario">
              {t.hero.faleComigo}
            </Button>
          </div>
        </div>

        {/* Cena 3D decorativa: inclina conforme o ponteiro */}
        <div
          className={styles.cena}
          ref={tilt.ref}
          onPointerMove={tilt.onPointerMove}
          onPointerLeave={tilt.onPointerLeave}
          aria-hidden="true"
        >
          <div className={styles.objeto}>
            <div className={styles.janela}>
              <div className={styles.janelaBarra}>
                <span />
                <span />
                <span />
                <em>Portfolio.jsx</em>
              </div>
              <pre className={styles.codigo}>
                <code>
                  <span className={styles.k}>export default</span> <span className={styles.k}>function</span>{' '}
                  <span className={styles.f}>Portfolio</span>() {'{'}
                  {'\n'}  <span className={styles.k}>return</span> (
                  {'\n'}    {'<'}
                  <span className={styles.t}>Dev</span>
                  {'\n'}      <span className={styles.a}>nome</span>=<span className={styles.s}>&quot;{perfil.nome}&quot;</span>
                  {'\n'}      <span className={styles.a}>foco</span>=<span className={styles.s}>&quot;full-stack&quot;</span>
                  {'\n'}      <span className={styles.a}>projetos</span>={'{'}<span className={styles.n}>{projetos.length}</span>{'}'}
                  {'\n'}    {'/>'}
                  {'\n'}  );
                  {'\n'}{'}'}
                </code>
              </pre>
            </div>
            <div className={styles.cartao}>
              <span className={styles.cartaoNumero}>{projetos.length}</span>
              <span className={styles.cartaoRotulo}>{t.hero.projetos}</span>
            </div>
            {CHIPS.map((chip) => (
              <span key={chip.classe} className={`${styles.chip} ${styles[chip.classe]}`}>
                {typeof chip.texto === 'string' ? chip.texto : chip.texto[idioma]}
              </span>
            ))}
          </div>
        </div>
      </div>

      <a href="#sobre" className={styles.rolar}>
        <span>{t.hero.rolar}</span>
        <span className={styles.rolarLinha} />
      </a>
    </section>
  );
}
