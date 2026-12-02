import { useCallback } from 'react';
import { perfil } from '../../../data/perfil';
import { useContactForm } from '../../../hooks/useContactForm';
import Section from '../../ui/Section/Section';
import Reveal from '../../ui/Reveal/Reveal';
import Button from '../../ui/Button/Button';
import Icon from '../../ui/Icon/Icon';
import styles from './Contact.module.css';

/** Campo de formulário com rótulo, mensagem de erro e atributos de acessibilidade. */
function Campo({ id, rotulo, erro, multilinha = false, ...props }) {
  const Elemento = multilinha ? 'textarea' : 'input';
  const idErro = `${id}-erro`;

  return (
    <div className={`${styles.campo} ${erro ? styles.campoErro : ''}`}>
      <label htmlFor={id}>{rotulo}</label>
      <Elemento
        id={id}
        name={id}
        aria-invalid={Boolean(erro)}
        aria-describedby={erro ? idErro : undefined}
        {...props}
      />
      {erro && (
        <p id={idErro} className={styles.erro} role="alert">
          {erro}
        </p>
      )}
    </div>
  );
}

/** Links para redes profissionais (só os preenchidos em perfil.js aparecem). */
const REDES = [
  { chave: 'github', rotulo: 'GitHub', icone: 'github' },
  { chave: 'linkedin', rotulo: 'LinkedIn', icone: 'linkedin' },
  { chave: 'instagram', rotulo: 'Instagram', icone: 'instagram' },
  { chave: 'beatstars', rotulo: 'BeatStars (meus beats)', icone: 'musica' },
].filter(({ chave }) => perfil.contato[chave]);

export default function Contact() {
  const { email } = perfil.contato;

  // Sem back-end: abre o app de e-mail do visitante com a mensagem já preenchida.
  const enviarPorEmail = useCallback(
    ({ nome, email: remetente, mensagem }) => {
      const assunto = encodeURIComponent(`Contato pelo portfólio — ${nome}`);
      const corpo = encodeURIComponent(`${mensagem}\n\n— ${nome} (${remetente})`);
      window.location.href = `mailto:${email}?subject=${assunto}&body=${corpo}`;
    },
    [email],
  );

  const { valores, status, erroDe, handleChange, handleBlur, handleSubmit } =
    useContactForm(enviarPorEmail);

  return (
    <Section
      id="contato"
      numero="04"
      rotulo="Contato"
      titulo="Vamos conversar?"
      descricao="Está contratando, tem um projeto em mente ou quer trocar uma ideia sobre código, IA ou música? Mande uma mensagem."
    >
      <div className={styles.grade}>
        <Reveal as="form" className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.linha}>
            <Campo
              id="nome"
              rotulo="Nome"
              autoComplete="name"
              placeholder="Como posso te chamar?"
              value={valores.nome}
              onChange={handleChange}
              onBlur={handleBlur}
              erro={erroDe('nome')}
            />
            <Campo
              id="email"
              type="email"
              rotulo="E-mail"
              autoComplete="email"
              placeholder="voce@empresa.com"
              value={valores.email}
              onChange={handleChange}
              onBlur={handleBlur}
              erro={erroDe('email')}
            />
          </div>
          <Campo
            id="mensagem"
            rotulo="Mensagem"
            multilinha
            rows={5}
            placeholder="Conte um pouco sobre a vaga ou o projeto…"
            value={valores.mensagem}
            onChange={handleChange}
            onBlur={handleBlur}
            erro={erroDe('mensagem')}
          />

          <div className={styles.envio}>
            <Button type="submit">
              Enviar mensagem <Icon nome="seta" tamanho={18} />
            </Button>
            <p className={styles.status} role="status">
              {status === 'enviado' && (
                <>
                  <Icon nome="check" tamanho={18} /> Mensagem pronta! Seu app de e-mail foi aberto para
                  concluir o envio.
                </>
              )}
            </p>
          </div>
        </Reveal>

        <Reveal as="aside" atraso={120} className={styles.lateral}>
          <p className={styles.lateralTitulo}>Prefere falar direto?</p>
          <a className={styles.email} href={`mailto:${email}`}>
            {email}
          </a>

          <ul className={styles.redes}>
            {REDES.map(({ chave, rotulo, icone }) => (
              <li key={chave}>
                <a href={perfil.contato[chave]} target="_blank" rel="noopener noreferrer">
                  <Icon nome={icone} tamanho={20} />
                  <span>{rotulo}</span>
                  <Icon nome="externo" tamanho={16} />
                </a>
              </li>
            ))}
          </ul>

          <p className={styles.nota}>{perfil.disponibilidade}.</p>
        </Reveal>
      </div>
    </Section>
  );
}
