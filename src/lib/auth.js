export function obterRequisitosSenha (senha, email) {
    const tamanhoValido = senha.length >= 8 && senha.length < 35

    const possuiLetras = /[a-zA-Z]/.test(senha)

    const possuiNumeros = /[0-9]/.test(senha)

    const diferenteDoEmail =
        email.trim() !== '' &&
        senha !== '' &&
        senha.toLowerCase() !== email.trim().toLowerCase()

    return {
        tamanhoValido,
        letrasENumeros: possuiLetras && possuiNumeros,
        diferenteDoEmail
    }
}

// Limpa as mensagens e marcações anteriores.
export function limparFeedback (formulario) {
    const campos = formulario.querySelectorAll(
        '[aria-invalid="true"]'
    )

    campos.forEach((campo) => {
        campo.removeAttribute('aria-invalid')
    })

    const mensagem = formulario.querySelector(
        '[data-feedback]'
    )

    if (mensagem) {
        mensagem.textContent = ''
        mensagem.removeAttribute('data-estado')
    }
}

// Exibe uma mensagem e destaca um campo, se necessário.
export function informar(
    formulario,
    texto,
    estado = 'info',
    campo = null
) {
    const mensagem = formulario.querySelector(
        '[data-feedback]'
    )

    if (mensagem) {
        mensagem.textContent = texto
        mensagem.setAttribute('data-estado', estado)
    }

    if (campo) {
        campo.setAttribute('aria-invalid', 'true')
        campo.focus()
    }
}