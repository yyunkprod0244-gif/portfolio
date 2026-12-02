import { useCallback } from 'react';
import { useConteudo, useLanguage } from '../../../hooks/useLanguage';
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
  { chave: 'beatstars', icone: 'musica' }, // rótulo traduzido: t.contato.beatstars
];

export default function Contact() {
  const { t } = useLanguage();
  const { perfil } = useConteudo();
  const { email } = perfil.contato;
  const { assunto: montarAssunto } = t.contato;
  const redes = REDES.filter(({ chave }) => perfil.contato[chave]);

  // Sem back-end: abre o app de e-mail do visitante com a mensagem já preenchida.
  const enviarPorEmail = useCallback(
    ({ nome, email: remetente, mensagem }) => {
      const assunto = encodeURIComponent(montarAssunto(nome));
      const corpo = encodeURIComponent(`${mensagem}\n\n— ${nome} (${remetente})`);
      window.location.href = `mailto:${email}?subject=${assunto}&body=${corpo}`;
    },
    [email, montarAssunto],
  );

  const { valores, status, temErro, handleChange, handleBlur, handleSubmit } =
    useContactForm(enviarPorEmail);
  // O texto do erro vem do idioma atual (troca junto se o visitante mudar o idioma)
  const erroDe = (campo) => (temErro(campo) ? t.contato.erros[campo] : undefined);

  return (
    <Section
      id="contato"
      numero="04"
      rotulo={t.contato.rotulo}
      titulo={t.contato.titulo}
      descricao={t.contato.descricao}
    >
      <div className={styles.grade}>
        <Reveal as="form" className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.linha}>
            <Campo
              id="nome"
              rotulo={t.contato.nome}
              autoComplete="name"
              placeholder={t.contato.nomePlaceholder}
              value={valores.nome}
              onChange={handleChange}
              onBlur={handleBlur}
              erro={erroDe('nome')}
            />
            <Campo
              id="email"
              type="email"
              rotulo={t.contato.email}
              autoComplete="email"
              placeholder={t.contato.emailPlaceholder}
              value={valores.email}
              onChange={handleChange}
              onBlur={handleBlur}
              erro={erroDe('email')}
            />
          </div>
          <Campo
            id="mensagem"
            rotulo={t.contato.mensagem}
            multilinha
            rows={5}
            placeholder={t.contato.mensagemPlaceholder}
            value={valores.mensagem}
            onChange={handleChange}
            onBlur={handleBlur}
            erro={erroDe('mensagem')}
          />

          <div className={styles.envio}>
            <Button type="submit">
              {t.contato.enviar} <Icon nome="seta" tamanho={18} />
            </Button>
            <p className={styles.status} role="status">
              {status === 'enviado' && (
                <>
                  <Icon nome="check" tamanho={18} /> {t.contato.enviado}
                </>
              )}
            </p>
          </div>
        </Reveal>

        <Reveal as="aside" atraso={120} className={styles.lateral}>
          <p className={styles.lateralTitulo}>{t.contato.prefereDireto}</p>
          <a className={styles.email} href={`mailto:${email}`}>
            {email}
          </a>

          <ul className={styles.redes}>
            {redes.map(({ chave, rotulo, icone }) => (
              <li key={chave}>
                <a href={perfil.contato[chave]} target="_blank" rel="noopener noreferrer">
                  <Icon nome={icone} tamanho={20} />
                  <span>{rotulo ?? t.contato.beatstars}</span>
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
