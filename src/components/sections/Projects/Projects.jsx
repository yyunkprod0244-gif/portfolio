import { useCallback, useMemo, useState } from 'react';
import { useConteudo, useLanguage } from '../../../hooks/useLanguage';
import Section from '../../ui/Section/Section';
import Reveal from '../../ui/Reveal/Reveal';
import Modal from '../../ui/Modal/Modal';
import ProjectFilter from '../../projects/ProjectFilter/ProjectFilter';
import ProjectCard from '../../projects/ProjectCard/ProjectCard';
import ProjectDetail from '../../projects/ProjectDetail/ProjectDetail';
import styles from './Projects.module.css';

export default function Projects() {
  const { t } = useLanguage();
  const { projetos, categorias } = useConteudo();
  const [filtro, setFiltro] = useState('todos');
  // Guarda só o id: assim a modal aberta acompanha a troca de idioma
  const [selecionadoId, setSelecionadoId] = useState(null);

  // Quantos projetos há em cada categoria
  const contagem = useMemo(
    () =>
      Object.fromEntries(
        categorias.map(({ id }) => [
          id,
          id === 'todos' ? projetos.length : projetos.filter((p) => p.categoria === id).length,
        ]),
      ),
    [categorias, projetos],
  );

  // Rótulo de cada categoria, para exibir no card e no detalhe
  const rotuloDaCategoria = useMemo(
    () => Object.fromEntries(categorias.map(({ id, rotulo }) => [id, rotulo])),
    [categorias],
  );

  // Lista derivada: só recalcula quando o filtro (ou o idioma) muda
  const visiveis = useMemo(
    () => (filtro === 'todos' ? projetos : projetos.filter((p) => p.categoria === filtro)),
    [filtro, projetos],
  );

  const selecionado = projetos.find((p) => p.id === selecionadoId) ?? null;

  // useCallback mantém a mesma referência entre renderizações,
  // o que permite ao React.memo dos cards pular re-renderizações.
  const abrir = useCallback((projeto) => setSelecionadoId(projeto.id), []);
  const fechar = useCallback(() => setSelecionadoId(null), []);

  return (
    <Section
      id="projetos"
      numero="02"
      rotulo={t.projetos.rotulo}
      titulo={t.projetos.titulo}
      descricao={t.projetos.descricao}
    >
      <ProjectFilter
        categorias={categorias}
        ativa={filtro}
        aoSelecionar={setFiltro}
        contagem={contagem}
      />

      <ul className={styles.grade} aria-live="polite">
        {visiveis.map((projeto, i) => (
          <Reveal as="li" key={projeto.id} atraso={(i % 3) * 90}>
            <ProjectCard
              projeto={projeto}
              categoria={rotuloDaCategoria[projeto.categoria]}
              indice={projetos.indexOf(projeto)}
              aoAbrir={abrir}
            />
          </Reveal>
        ))}
      </ul>

      <Modal aberto={Boolean(selecionado)} aoFechar={fechar} titulo={selecionado?.titulo}>
        {/* key reinicia a galeria ao trocar de projeto */}
        {selecionado && (
          <ProjectDetail
            key={selecionado.id}
            projeto={selecionado}
            categoria={rotuloDaCategoria[selecionado.categoria]}
          />
        )}
      </Modal>
    </Section>
  );
}
