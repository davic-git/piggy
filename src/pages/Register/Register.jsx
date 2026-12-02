import { useState } from 'react'
import { Link } from 'react-router-dom'
import { IconeCirculo, IconeConcluido } from '../../components/icons/Icones'

import AuthLayout from '../../components/auth/AuthLayout'
import CampoSenha from '../../components/auth/CampoSenha'

import {
  obterRequisitosSenha,
  limparFeedback,
  informar,
} from '../../lib/auth'

import styles from '../../styles/AuthForm.module.css'

export default function Cadastro() {

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')

  const requisitos = obterRequisitosSenha(
    senha,
    email
  )

  const senhaValida =
    requisitos.tamanhoValido &&
    requisitos.letrasENumeros &&
    requisitos.diferenteDoEmail

  function handleSubmit(event) {
    event.preventDefault()

    const formulario = event.currentTarget

    limparFeedback(formulario)

    const campoNome = formulario.querySelector(
      '[name="nome"]'
    )

    const campoEmail = formulario.querySelector(
      '[name="email"]'
    )

    const campoSenha = formulario.querySelector(
      '[name="senha"]'
    )

    const campoTermos = formulario.querySelector(
      '[name="termos"]'
    )

    const nomeVazio = campoNome.value.trim() === ''
    const emailVazio = campoEmail.value.trim() === ''

    const emailInvalido =
      campoEmail.validity.typeMismatch

    const termosAceitos = campoTermos.checked

    if (nomeVazio) {
      informar(
        formulario,
        'Informe seu nome.',
        'erro',
        campoNome
      )

    } else if (emailVazio) {
      informar(
        formulario,
        'Informe seu e-mail.',
        'erro',
        campoEmail
      )

    } else if (emailInvalido) {
      informar(
        formulario,
        'Informe um e-mail válido.',
        'erro',
        campoEmail
      )

    } else if (!requisitos.tamanhoValido) {
      informar(
        formulario,
        'A senha precisa ter 8 caracteres ou mais.',
        'erro',
        campoSenha
      )

    } else if (!requisitos.letrasENumeros) {
      informar(
        formulario,
        'A senha precisa conter letras e números.',
        'erro',
        campoSenha
      )

    } else if (!requisitos.diferenteDoEmail) {
      informar(
        formulario,
        'A senha precisa ser diferente do e-mail.',
        'erro',
        campoSenha
      )

    } else if (!termosAceitos) {
      informar(
        formulario,
        'É necessário aceitar os termos de uso.',
        'erro',
        campoTermos
      )

    } else if (senhaValida) {
      informar(
        formulario,
        'Dados válidos. Serviço de cadastro ainda não conectado.',
        'sucesso'
      )
    }
  }

  function handleInput(event) {
    limparFeedback(event.currentTarget)
  }

  function handleGoogle(event) {
    informar(
      event.currentTarget.form,
      'O cadastro com Google ainda não está disponível.'
    )
  }

  function handleTermos(event) {
    informar(
      event.currentTarget.form,
      'Os termos de uso ainda não foram disponibilizados.'
    )
  }

  function handlePrivacidade(event) {
    informar(
      event.currentTarget.form,
      'A política de privacidade ainda não foi disponibilizada.'
    )
  }

  return (
    <AuthLayout>

      <form
        className={styles.formulario}
        onSubmit={handleSubmit}
        onInput={handleInput}
        noValidate
      >

        <div>
          <h1 className={styles.titulo}>
            Criar sua conta
          </h1>

          <p className={styles.subtitulo}>
            Leva um minuto. Contas e cartões
            você cadastra depois.
          </p>
        </div>

        <div className={styles.campo}>
          <label htmlFor="nome">
            Nome
          </label>

          <input
            id="nome"
            name="nome"
            type="text"
            placeholder="Como quer ser chamado"
            autoComplete="name"
            required
          />
        </div>

        <div className={styles.campo}>
          <label htmlFor="email">
            E-mail
          </label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="nome@exemplo.com"
            autoComplete="email"
            value={email}
            onChange={event => setEmail(
              event.target.value
            )}
            required
          />
        </div>

        <div className={styles.campo}>
          <label htmlFor="senha">
            Senha
          </label>

          <CampoSenha
            id="senha"
            name="senha"
            autoComplete="new-password"
            value={senha}
            onChange={event => setSenha(
              event.target.value
            )}
          />

          <ul className={styles.requisitos}>

            <li
              className={`${styles.requisito} ${
                requisitos.tamanhoValido
                  ? styles.requisitoValido
                  : ''
              }`}
            >
              {requisitos.tamanhoValido
                ? <IconeConcluido size={13} />
                : <IconeCirculo size={13} />}

              8 caracteres ou mais
            </li>

            <li
              className={`${styles.requisito} ${
                requisitos.letrasENumeros
                  ? styles.requisitoValido
                  : ''
              }`}
            >
              {requisitos.letrasENumeros
                ? <IconeConcluido size={13} />
                : <IconeCirculo size={13} />}

              Letras e números
            </li>

            <li
              className={`${styles.requisito} ${
                requisitos.diferenteDoEmail
                  ? styles.requisitoValido
                  : ''
              }`}
            >
              {requisitos.diferenteDoEmail
                ? <IconeConcluido size={13} />
                : <IconeCirculo size={13} />}

              Diferente do seu e-mail
            </li>

          </ul>
        </div>

        <div className={styles.checkbox}>
          <input
            id="termos"
            name="termos"
            type="checkbox"
            required
          />

          <div>
            <label htmlFor="termos">
              Li e aceito os{' '}
            </label>

            <button
              type="button"
              className={styles.link}
              onClick={handleTermos}
            >
              Termos de uso
            </button>

            {' e a '}

            <button
              type="button"
              className={styles.link}
              onClick={handlePrivacidade}
            >
              Política de privacidade
            </button>.
          </div>
        </div>

        <p
          className={styles.feedback}
          data-feedback
          role="status"
          aria-live="polite"
        />

        <button
          type="submit"
          className={styles.botaoPrincipal}
        >
          Criar conta
        </button>

        <div className={styles.divisor}>
          ou
        </div>

        <button
          type="button"
          className={styles.botaoGoogle}
          onClick={handleGoogle}
        >
          Continuar com Google
        </button>

        <p className={styles.alternativa}>
          Já tem conta?{' '}

          <Link
            to="/login"
            className={styles.link}
          >
            Entrar
          </Link>
        </p>

      </form>

    </AuthLayout>
  )
}