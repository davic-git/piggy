// =============================================================================
// Dados de exemplo do Dashboard (spec 01-dashboard, seção 9).
// Quando existir API, este arquivo some e os componentes recebem os mesmos
// formatos vindos do servidor. Por isso os dados ficam SEPARADOS da tela.
//
// Todo dinheiro está em CENTAVOS (número inteiro): R$ 44,90 = 4490.
// Motivo: em JavaScript, 0.1 + 0.2 = 0.30000000000000004. Somando centavos
// inteiros a conta é sempre exata. Só dividimos por 100 na hora de mostrar.
// =============================================================================

// new Date(ano, mês, dia) — o mês começa em ZERO: 10 = novembro.
const dia = (n) => new Date(2026, 10, n)

// "Hoje" fixo enquanto os dados são de exemplo, para os números fecharem.
export const HOJE = dia(11)
export const INICIO_DO_MES = dia(1)
export const FIM_DO_MES = dia(30)

export const saldoEmConta = 707000

// Saldo no fim de cada dia, de 1 a 11 nov. O último é o saldo de hoje.
export const historicoSaldo = [
  { data: dia(1), saldo: 210000 },
  { data: dia(2), saldo: 210000 },
  { data: dia(3), saldo: 158000 },
  { data: dia(4), saldo: 158000 },
  { data: dia(5), saldo: 94000 },
  { data: dia(6), saldo: 61000 },
  { data: dia(7), saldo: 43695 },
  { data: dia(8), saldo: 723695 }, // salário
  { data: dia(9), saldo: 721505 },
  { data: dia(10), saldo: 697890 },
  { data: dia(11), saldo: 707000 },
]

export const vencimentos = [
  { id: 'netflix', data: dia(10), nome: 'Netflix', origem: 'Recorrente', centavos: 4490 },
  { id: 'fatura-nubank', data: dia(12), nome: 'Fatura Nubank', origem: 'Fatura', centavos: 241840 },
  { id: 'internet', data: dia(15), nome: 'Internet', origem: 'Recorrente', centavos: 10990 },
  { id: 'condominio', data: dia(18), nome: 'Condomínio', origem: 'Recorrente', centavos: 68000 },
  { id: 'energia', data: dia(20), nome: 'Energia elétrica', origem: 'Recorrente', centavos: 25332 },
  { id: 'fatura-inter', data: dia(25), nome: 'Fatura Inter', origem: 'Fatura', centavos: 84230 },
]

export const receitasPrevistas = [
  { id: 'freela', data: dia(28), nome: 'Freela', centavos: 120000 },
]

// Textos com valores dentro viram uma lista de "partes":
//   'texto'                -> texto comum
//   { centavos: 4490 }     -> dinheiro (respeita "ocultar valores")
//   { destaque: '73%' }    -> negrito
export const alertas = [
  {
    id: 'netflix-vencida',
    nivel: 'grave',
    titulo: 'Netflix venceu ontem',
    detalhe: [{ centavos: 4490 }, ' · recorrente'],
    acao: 'Marcar como pago',
    vencimentoId: 'netflix', // liga o alerta ao vencimento: pagar um resolve o outro
  },
  {
    id: 'delivery-limite',
    nivel: 'aviso',
    titulo: 'Delivery passou do limite',
    detalhe: [{ centavos: 64000 }, ' de ', { centavos: 50000 }, ' em novembro'],
    acao: 'Ajustar limite',
    destino: '/categories',
  },
  {
    id: 'nubank-media',
    nivel: 'aviso',
    titulo: 'Fatura Nubank acima da média',
    detalhe: ['18% acima dos últimos 3 meses'],
    acao: 'Ver fatura',
    destino: '/invoices',
  },
]

export const sugestaoPatrono = {
  texto: [
    'Pagar a fatura do Nubank em ',
    { destaque: '12 nov.' },
    ' faz o uso do cartão cair para ',
    { destaque: '73%' },
    '.',
  ],
}

// BLOCO B 
 //Entradas x saidas
 export const fluxoMes = {
  entradas: 845000,
  saidas: 348000,
 }

 export const fluxoMesAnterior = {
  entradas: 812500,
  saidas: 397500,
 }

 //Histórico mensal de entradas e sídas
 export const historicoFluxo = [
  {
    id: 'jun',
    mes: 'jun.',
    entradas: 720000,
    saidas: 600000,
  },
  {
    id: 'jul',
    mes: 'jul.',
    entradas: 735000,
    saidas: 645000,
  },
  {
    id: 'ago',
    mes: 'ago.',
    entradas: 710000,
    saidas: 610000,
  },
  {
    id: 'set',
    mes: 'set.',
    entradas: 810000,
    saidas: 605000,
  },
  {
    id: 'out',
    mes: 'out.',
    entradas: 830000,
    saidas: 640000,
  },
  {
    id: 'nov',
    mes: 'nov. até 11',
    ...fluxoMes
  },
 ]

 //Faturas dos cartões
export const faturas = [
  {
    id: 'nubank',
    nome: 'Nubank',
    valor: 241840,
    limite: 1100000,
    parcelasFuturas: 619800,
    outrosCompromissos: 184000,
    status: 'fechada',
    vencimento: dia(12),
  },
  {
    id: 'inter',
    nome: 'Inter',
    valor: 84230,
    limite: 300000,
    parcelasFuturas: 0,
    status: 'aberta',
    fechamento: dia(18),
    vencimento: dia(25),
  },
  {
    id: 'c6-bank',
    nome: 'C6 Bank',
    valor: 345607,
    limite: 500000,
    parcelasFuturas: 0,
    status: 'aberta',
    fechamento: dia(18),
    vencimento: dia(25),
  },
]

 //Metas financeiras
 export const metas = [
  {
    id: 'viagem-chile',
    nome: 'Viagem ao Chile',
    guardado: 310000,
    objetivo: 800000,
    prazo: new Date(2027, 6, 31),
    reserva: 'Viagem',
    ritmo: 'no-ritmo',
  },
  {
    id: 'carro',
    nome: 'Carro',
    guardado: 120000,
    objetivo: 4000000,
    prazo: new Date(2028, 11, 31),
    reserva: 'Carro',
    ritmo: 'atrasada',
  },
  {
    id: 'notebook',
    nome: 'Notebook',
    guardado: 650000,
    objetivo: 650000,
    prazo: new Date(2026, 9, 31),
    ritmo: 'no-ritmo',
    dataConclusao: new Date(2026, 9, 20),
  },
 ]

 //Reservas financeiras
 export const reservas = [
  {
    id: 'emergencia',
    nome: 'Emergência',
    centavos: 800000,
    variacaoMes: 0,
    cor: 'principal',
  },
    {
    id: 'viagem',
    nome: 'Viagem',
    centavos: 310000,
    variacaoMes: 30000,
    cor: 'secundaria',
  },
  {
    id: 'carro',
    nome: 'Carro',
    centavos: 120000,
    variacaoMes: 0,
    cor: 'terciaria',
  },
 ]


// Categorias e orçamento mensal
export const categorias = [
  {
    id: 'moradia',
    nome: 'Moradia',
    centavos: 120000,
    limite: 125000,
  },
  {
    id: 'mercado',
    nome: 'Mercado',
    centavos: 82000,
    limite: 140000,
  },
  {
    id: 'delivery',
    nome: 'Delivery',
    centavos: 64000,
    limite: 50000,
  },
  {
    id: 'transporte',
    nome: 'Transporte',
    centavos: 41000,
    limite: 60000,
  },
  {
    id: 'lazer',
    nome: 'Lazer',
    centavos: 23000,
    limite: 40000,
  },
  {
    id: 'outras',
    nome: 'Outras',
    centavos: 18000,
    limite: 85000,
  },
]

// Transações recentes
export const transacoes = [
  {
    id: 'ifood',
    descricao: 'iFood',
    categoria: 'Delivery',
    conta: 'Nubank',
    data: new Date(2026, 10, 11, 9, 12),
    centavos: -5890,
  },
  {
    id: 'pix-ana',
    descricao: 'Pix recebido de Ana Souza',
    categoria: 'Transferência',
    conta: 'Inter',
    data: new Date(2026, 10, 11, 8, 40),
    centavos: 15000,
  },
  {
    id: 'uber',
    descricao: 'Uber',
    categoria: 'Transporte',
    conta: 'Nubank',
    data: new Date(2026, 10, 10, 19, 5),
    centavos: -2350,
  },
  {
    id: 'supermercado',
    descricao: 'Supermercado Guanabara',
    categoria: 'Mercado',
    conta: 'Inter',
    data: new Date(2026, 10, 10, 12, 30),
    centavos: -21200,
  },
  {
    id: 'spotify',
    descricao: 'Spotify',
    categoria: 'Assinaturas',
    conta: 'Nubank',
    data: new Date(2026, 10, 9, 21, 10),
    centavos: -2190,
  },
  {
    id: 'salario',
    descricao: 'Salário',
    categoria: 'Renda',
    conta: 'Inter',
    data: new Date(2026, 10, 8, 10, 0),
    centavos: 680000,
  },
]

// Total de transações do mês informado
// futuramente pela API.
export const totalTransacoesMes = 42
