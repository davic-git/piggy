export function filtrarPorConta(transacoes, contaId) {
    if (contaId === 'todas') {
        return transacoes
    }

    return transacoes.filter(
        transacao => transacao.contaId === contaId
    )
}

export function contarLancamentos(transacoes, contaId) {
    const filtradas = filtrarPorConta(transacoes, contaId)

    return filtradas.length
}

export function obterNomeConta(contas, contaId) {
    if (contaId === 'todas') {
        return 'Todas as contas e cartões'
    }

    const conta = contas.find(
        conta => conta.Id === contaId
    )

    if (!conta) {
        return 'Conta desconhecida'
    }
    
    return  `${conta.instituicao} •• ${conta.identificador}`
}