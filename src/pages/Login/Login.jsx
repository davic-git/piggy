
import { Link } from 'react-router-dom'

import AuthLayout from '../../components/auth/AuthLayout'
import CampoSenha from '../../components/auth/CampoSenha'

import {
  limparFeedback,
  informar,
} from '../../lib/auth'

import styles from '../../styles/AuthForm.module.css'

export default function Login() {

  function handleSubmit(event) {
    event.preventDefault()

    const formulario = event.currentTarget

    limparFeedback(formulario)

    const campoEmail = formulario.querySelector(
      '[name="email"]'
    )

    const campoSenha = formulario.querySelector(
      '[name="senha"]'
    )

    const email = campoEmail.value.trim()
    const senha = campoSenha.value

    const emailVazio = email === ''

    const emailInvalido =
      campoEmail.validity.typeMismatch

    const senhaVazia = senha === ''

    if (emailVazio) {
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

    } else if (senhaVazia) {
      informar(
        formulario,
        'Informe sua senha.',
        'erro',
        campoSenha
      )

    } else {
      informar(
        formulario,
        'Campos válidos. Autenticação ainda não conectada.',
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
      'O login com Google ainda não está disponível.'
    )
  }

  function handleRecuperacao(event) {
    informar(
      event.currentTarget.form,
      'A recuperação de senha ainda não está disponível.'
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
            Entrar no Piggy
          </h1>

          <p className={styles.subtitulo}>
            Use o e-mail e a senha da sua conta.
          </p>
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
            required
          />
        </div>

        <div className={styles.campo}>

          <div className={styles.labelLinha}>
            <label htmlFor="senha">
              Senha
            </label>

            <button
              type="button"
              className={styles.link}
              onClick={handleRecuperacao}
            >
              Esqueci a senha
            </button>
          </div>

          <CampoSenha
            id="senha"
            name="senha"
            autoComplete="current-password"
          />

        </div>

        <label className={styles.checkbox}>
          <input
            type="checkbox"
            name="manterConectado"
            defaultChecked
          />

          Manter conectado neste dispositivo
        </label>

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
          Entrar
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
          Ainda não tem conta?{' '}

          <Link
            to="/cadastro"
            className={styles.link}
          >
            Criar conta
          </Link>
        </p>

      </form>

    </AuthLayout>
  )
}
