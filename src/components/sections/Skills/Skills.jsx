import { gruposDeHabilidades, competencias } from '../../../data/habilidades';
import { projetos } from '../../../data/projetos';
import Section from '../../ui/Section/Section';
import Reveal from '../../ui/Reveal/Reveal';
import styles from './Skills.module.css';

/**
 * Conta em quantos projetos cada tecnologia aparece.
 * Assim a seção de habilidades é "comprovada" pelos próprios projetos.
 */
const usoPorTecnologia = projetos.reduce((mapa, projeto) => {
  projeto.tecnologias.forEach((tec) => mapa.set(tec, (mapa.get(tec) ?? 0) + 1));
  return mapa;
}, new Map());

const totalProjetos = projetos.length;

function SkillGroup({ grupo, atraso }) {
  return (
    <Reveal as="article" atraso={atraso} className={styles.grupo}>
      <h3 className={styles.grupoTitulo}>{grupo.titulo}</h3>
      <p className={styles.grupoDescricao}>{grupo.descricao}</p>

      <ul className={styles.itens}>
        {grupo.itens.map((item) => {
          const uso = usoPorTecnologia.get(item) ?? 0;
          return (
            <li key={item} className={styles.item}>
              <span className={styles.nome}>{item}</span>
              {uso > 0 && (
                <span
                  className={styles.uso}
                  title={`Usado em ${uso} de ${totalProjetos} projetos`}
                >
                  <span
                    className={styles.barra}
                    style={{ '--proporcao': uso / totalProjetos }}
                    aria-hidden="true"
                  />
                  {uso} {uso === 1 ? 'projeto' : 'projetos'}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </Reveal>
  );
}

export default function Skills() {
  return (
    <Section
      id="habilidades"
      numero="03"
      rotulo="Habilidades"
      titulo="O que eu sei fazer — e onde já usei."
      descricao="Tecnologias organizadas por área. O indicador mostra em quantos projetos deste portfólio cada uma foi aplicada."
    >
      <div className={styles.grade}>
        {gruposDeHabilidades.map((grupo, i) => (
          <SkillGroup key={grupo.id} grupo={grupo} atraso={(i % 2) * 90} />
        ))}
      </div>

      <h3 className={styles.subtitulo}>Competências</h3>
      <ul className={styles.competencias}>
        {competencias.map(({ titulo, texto }, i) => (
          <Reveal as="li" key={titulo} atraso={i * 80} className={styles.competencia}>
            <span className={styles.competenciaNumero}>{String(i + 1).padStart(2, '0')}</span>
            <h4>{titulo}</h4>
            <p>{texto}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
