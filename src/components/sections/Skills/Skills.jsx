import { useMemo } from 'react';
import { useConteudo, useLanguage } from '../../../hooks/useLanguage';
import Section from '../../ui/Section/Section';
import Reveal from '../../ui/Reveal/Reveal';
import styles from './Skills.module.css';

/**
 * Conta em quantos projetos cada tecnologia aparece.
 * Assim a seção de habilidades é "comprovada" pelos próprios projetos.
 */
function contarUso(projetos) {
  return projetos.reduce((mapa, projeto) => {
    projeto.tecnologias.forEach((tec) => mapa.set(tec, (mapa.get(tec) ?? 0) + 1));
    return mapa;
  }, new Map());
}

function SkillGroup({ grupo, atraso, usoPorTecnologia, totalProjetos, t }) {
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
                  title={t.habilidades.usadoEm(uso, totalProjetos)}
                >
                  <span
                    className={styles.barra}
                    style={{ '--proporcao': uso / totalProjetos }}
                    aria-hidden="true"
                  />
                  {uso} {t.habilidades.projetos(uso)}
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
  const { t } = useLanguage();
  const { projetos, gruposDeHabilidades, competencias } = useConteudo();
  const usoPorTecnologia = useMemo(() => contarUso(projetos), [projetos]);

  return (
    <Section
      id="habilidades"
      numero="03"
      rotulo={t.habilidades.rotulo}
      titulo={t.habilidades.titulo}
      descricao={t.habilidades.descricao}
    >
      <div className={styles.grade}>
        {gruposDeHabilidades.map((grupo, i) => (
          <SkillGroup
            key={grupo.id}
            grupo={grupo}
            atraso={(i % 2) * 90}
            usoPorTecnologia={usoPorTecnologia}
            totalProjetos={projetos.length}
            t={t}
          />
        ))}
      </div>

      <h3 className={styles.subtitulo}>{t.habilidades.competencias}</h3>
      <ul className={styles.competencias}>
        {competencias.map(({ titulo, texto }, i) => (
          <Reveal as="li" key={i} atraso={i * 80} className={styles.competencia}>
            <span className={styles.competenciaNumero}>{String(i + 1).padStart(2, '0')}</span>
            <h4>{titulo}</h4>
            <p>{texto}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
