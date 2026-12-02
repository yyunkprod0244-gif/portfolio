import { useCallback, useMemo, useState } from 'react';
import { projetos, categorias } from '../../../data/projetos';
import Section from '../../ui/Section/Section';
import Reveal from '../../ui/Reveal/Reveal';
import Modal from '../../ui/Modal/Modal';
import ProjectFilter from '../../projects/ProjectFilter/ProjectFilter';
import ProjectCard from '../../projects/ProjectCard/ProjectCard';
import ProjectDetail from '../../projects/ProjectDetail/ProjectDetail';
import styles from './Projects.module.css';

// Quantos projetos há em cada categoria (calculado uma vez, os dados são estáticos)
const CONTAGEM = categorias.reduce((acc, categoria) => {
  acc[categoria] =
    categoria === 'Todos' ? projetos.length : projetos.filter((p) => p.categoria === categoria).length;
  return acc;
}, {});

export default function Projects() {
  const [filtro, setFiltro] = useState('Todos');
  const [selecionado, setSelecionado] = useState(null);

  // Lista derivada: só recalcula quando o filtro muda
  const visiveis = useMemo(
    () => (filtro === 'Todos' ? projetos : projetos.filter((p) => p.categoria === filtro)),
    [filtro],
  );

  // useCallback mantém a mesma referência entre renderizações,
  // o que permite ao React.memo dos cards pular re-renderizações.
  const abrir = useCallback((projeto) => setSelecionado(projeto), []);
  const fechar = useCallback(() => setSelecionado(null), []);

  return (
    <Section
      id="projetos"
      numero="02"
      rotulo="Projetos"
      titulo="Trabalhos selecionados do curso."
      descricao="Cada projeto explora uma parte diferente do front-end — de arquitetura com micro frontends a testes, performance e CI/CD. Clique em um card para ver imagens e detalhes."
    >
      <ProjectFilter
        categorias={categorias}
        ativa={filtro}
        aoSelecionar={setFiltro}
        contagem={CONTAGEM}
      />

      <ul className={styles.grade} aria-live="polite">
        {visiveis.map((projeto, i) => (
          <Reveal as="li" key={projeto.id} atraso={(i % 3) * 90}>
            <ProjectCard projeto={projeto} indice={projetos.indexOf(projeto)} aoAbrir={abrir} />
          </Reveal>
        ))}
      </ul>

      <Modal aberto={Boolean(selecionado)} aoFechar={fechar} titulo={selecionado?.titulo}>
        {/* key reinicia a galeria ao trocar de projeto */}
        {selecionado && <ProjectDetail key={selecionado.id} projeto={selecionado} />}
      </Modal>
    </Section>
  );
}
