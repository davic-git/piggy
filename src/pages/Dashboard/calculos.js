import { amanha } from '../../lib/datas'

// Soma o campo "centavos" de uma lista.
export function somar(itens) {
  return itens.reduce((total, item) => total + item.centavos, 0)
}

// "Como calculamos" (spec 3.1):
//   saldo − vencimentos até o fim do mês + receitas previstas = previsto
// O previsto NUNCA é guardado: é calculado sempre a partir dos dados.
// Se um vencimento é pago, o resultado se ajusta sozinho.
export function calcularPrevisao({ saldo, vencimentos, receitas }) {
  const totalVencimentos = somar(vencimentos)
  const totalReceitas = somar(receitas)
  return {
    totalVencimentos,
    totalReceitas,
    previsto: saldo - totalVencimentos + totalReceitas,
  }
}

// Pontos do saldo de hoje até o fim do mês, um degrau por lançamento.
// Vencidos e não pagos entram amanhã (não dá para pagar no passado).
export function projetarSaldo({ saldo, hoje, fim, vencimentos, receitas }) {
  const dataMinima = amanha(hoje)

  const eventos = [
    ...vencimentos.map((v) => ({
      data: v.data < dataMinima ? dataMinima : v.data,
      centavos: -v.centavos,
    })),
    ...receitas.map((r) => ({ data: r.data, centavos: r.centavos })),
  ].sort((a, b) => a.data - b.data)

  const pontos = [{ data: hoje, saldo }]
  let atual = saldo
  for (const evento of eventos) {
    atual += evento.centavos
    pontos.push({ data: evento.data, saldo: atual })
  }
  pontos.push({ data: fim, saldo: atual })
  return pontos
}

export function calcularPercentual(valor, maximo) {
  if (maximo === 0) return 0

  return (valor/maximo)*100
}

export function calcularVariacao(atual, anterior) {
  if (anterior === 0) return null

  return ((atual - anterior) / anterior) * 100
}

export function calcularDisponivel(limite, comprometido) {
  return limite - comprometido
}

// Calcula o total comprometido do cartão.
export function calcularComprometido(fatura) {
  return (
    fatura.valor +
    (fatura.parcelasFuturas ?? 0) +
    (fatura.outrosCompromissos ?? 0)
  )
}

export function obterEstadoMeta(meta) {
  if (meta.guardado >= meta.objetivo) {
    return 'concluida'
  }

  return meta.ritmo
}

//Calcula o resumo das metas
export function calcularResumoMetas(metas, hoje) {
  const emAndamento = metas.filter(
    (meta) => obterEstadoMeta(meta) !== 'concluida'
  ).length

  const concluidasNoAno = metas.filter(
    (meta) =>
      obterEstadoMeta(meta) === 'concluida' &&
      meta.dataConclusao?.getFullYear() === hoje.getFullYear()
  ).length

  return {
    emAndamento,
    concluidasNoAno,
  }
}

//Calcula o resumo das reservas financeiras
export function calcularResumoReservas(reservas) {
  const total = somar(reservas)

  const variacaoMes = reservas.reduce(
    (total, reserva) => total + reserva.variacaoMes,
    0
  )

  return {
    total,
    variacaoMes,
  }
}

//Calcula os dias restantes dentro do mês atual, sem contar o dia de hoje
export function calcularDiasRestantes(hoje, fim) {
  return Math.max(0, fim.getDate() - hoje.getDate())
}

//Calcula o resumo do orçamento mensal
export function calcularResumoOrcamento(categorias, hoje, fim) {
  const totalGasto = somar(categorias)

  const orcamentoTotal = categorias.reduce(
    (total, categoria) => total + categoria.limite,
    0
  )

  const acimaDoLimite = categorias.filter(
    (categoria) => categoria.centavos > categoria.limite
  ).length

  const percentual = calcularPercentual(
    totalGasto,
    orcamentoTotal
  )

  const restante = orcamentoTotal - totalGasto

  const diasRestantes = calcularDiasRestantes(hoje, fim)

  const valorPorDia = diasRestantes > 0
    ? Math.floor(Math.max(0, restante) / diasRestantes)
    : 0

    return (
      {
        totalGasto,
        orcamentoTotal,
        acimaDoLimite,
        percentual,
        restante,
        diasRestantes,
        valorPorDia,
      }
    )
}

// Retorna as transações mais recentes.
export function obterTransacoesRecentes(
  transacoes,
  quantidade = 6
) {
  return [...transacoes]
    .sort((a, b) => b.data - a.data)
    .slice(0, quantidade)
}


// Calcula o resumo financeiro e compara os períodos.
export function calcularResumoFluxo(atual, anterior) {
  const resultadoAtual = atual.entradas - atual.saidas

  const resultadoAnterior =
    anterior.entradas - anterior.saidas

  const variacaoEntradas = calcularVariacao(
    atual.entradas,
    anterior.entradas
  )

  const variacaoSaidas = calcularVariacao(
    atual.saidas,
    anterior.saidas
  )

  const variacaoResultado =
    resultadoAtual - resultadoAnterior

  return {
    entradas: atual.entradas,
    saidas: atual.saidas,
    resultado: resultadoAtual,
    variacaoEntradas,
    variacaoSaidas,
    variacaoResultado,
  }
}