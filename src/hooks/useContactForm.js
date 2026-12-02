import { useState } from 'react';

const VAZIO = { nome: '', email: '', mensagem: '' };
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Regras de validação. Retorna um objeto { campo: 'mensagem de erro' }. */
export function validarContato(valores) {
  const erros = {};
  if (valores.nome.trim().length < 2) erros.nome = 'Informe seu nome.';
  if (!REGEX_EMAIL.test(valores.email.trim())) erros.email = 'Informe um e-mail válido.';
  if (valores.mensagem.trim().length < 10)
    erros.mensagem = 'Escreva uma mensagem com pelo menos 10 caracteres.';
  return erros;
}

/**
 * Estado e regras do formulário de contato.
 * O envio é delegado à função "aoEnviar", recebida por parâmetro —
 * assim o hook não sabe (nem precisa saber) se a mensagem vai por e-mail, API etc.
 */
export function useContactForm(aoEnviar) {
  const [valores, setValores] = useState(VAZIO);
  const [erros, setErros] = useState({});
  const [tocados, setTocados] = useState({});
  const [status, setStatus] = useState('ocioso'); // ocioso | enviado

  function handleChange(evento) {
    const { name, value } = evento.target;
    const proximos = { ...valores, [name]: value };
    setValores(proximos);
    // Revalida só os campos que o usuário já visitou, para não exibir erro cedo demais
    if (tocados[name]) setErros(validarContato(proximos));
    if (status === 'enviado') setStatus('ocioso');
  }

  function handleBlur(evento) {
    setTocados((t) => ({ ...t, [evento.target.name]: true }));
    setErros(validarContato(valores));
  }

  function handleSubmit(evento) {
    evento.preventDefault();
    const encontrados = validarContato(valores);
    setErros(encontrados);
    setTocados({ nome: true, email: true, mensagem: true });

    if (Object.keys(encontrados).length > 0) {
      // Leva o foco ao primeiro campo com erro (acessibilidade)
      evento.target.querySelector(`[name="${Object.keys(encontrados)[0]}"]`)?.focus();
      return;
    }

    aoEnviar(valores);
    setStatus('enviado');
    setValores(VAZIO);
    setTocados({});
  }

  /** Erro só aparece depois que o campo foi tocado. */
  const erroDe = (campo) => (tocados[campo] ? erros[campo] : undefined);

  return { valores, status, erroDe, handleChange, handleBlur, handleSubmit };
}
