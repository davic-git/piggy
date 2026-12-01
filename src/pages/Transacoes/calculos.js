export const MOEDAS = ['BRL','USD','GBP','UYU','JPY']
export const TIPOS = { entrada:'Entrada', saida:'Saída', estorno:'Estorno', transferencia:'Transferência' }
export const TAXAS_DEMO = { BRL:1, USD:5.42, GBP:7.14, UYU:0.135, JPY:0.0362 }
export const escala = moeda => moeda === 'JPY' ? 1 : 100
export function formatarValor(valor, moeda='BRL') {
  return valor == null ? 'Indisponível' : new Intl.NumberFormat('pt-BR',{style:'currency',currency:moeda}).format(valor/escala(moeda))
}
export function lerValor(texto, moeda) {
  const s = String(texto).trim()
  const precisao = moeda === 'JPY' ? 0 : 2
  if (!(precisao ? /^\d+(?:[,.]\d{1,2})?$/ : /^\d+$/).test(s)) return null
  const [inteiro,fracao=''] = s.replace(',','.').split('.')
  const n = Number(inteiro)*escala(moeda) + Number(fracao.padEnd(precisao,'0') || 0)
  return Number.isSafeInteger(n) && n > 0 ? n : null
}
export const normalizar = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
export function filtrarPorConta(transacoes, contaId) {
  return contaId === 'todas' ? transacoes : transacoes.filter(t=>t.contaId===contaId || t.destinoId===contaId)
}
export const contarLancamentos = (ts,id) => filtrarPorConta(ts,id).length
export function obterNomeConta(contas,id) {
  if(id==='todas') return 'Todas as contas e cartões'
  if(id==='reservas') return 'Reservas'
  const c=contas.find(c=>c.id===id)
  return c ? `${c.instituicao}${c.identificador ? ` •• ${c.identificador}` : ''}` : 'Conta desconhecida'
}
export function dataValida(data) {
  if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?$/.test(data)) return false
  const d=new Date(data.length===16?data+':00Z':data+'Z')
  return Number.isFinite(+d) && d.toISOString().slice(0,16)===data.slice(0,16)
}
export function subtrairDias(data,dias) {
  const d=new Date(data+'T12:00:00Z'); d.setUTCDate(d.getUTCDate()-dias); return d.toISOString().slice(0,10)
}
export function filtrarTransacoes(ts,{conta='todas',busca='',categoria='todas',tipo='todos',dias=7,fim='2026-11-11'}={}) {
  const inicio=dias ? subtrairDias(fim,dias-1) : ''
  const q=normalizar(busca)
  return filtrarPorConta(ts,conta).filter(t=> {
    const data=t.data.slice(0,10)
    const texto=normalizar(`${t.descricao} ${t.categoria} ${t.valor/escala(t.moeda)} ${formatarValor(t.valor,t.moeda)}`)
    return (!q||texto.includes(q)) && (categoria==='todas'||t.categoria===categoria) && (tipo==='todos'||t.tipo===tipo) && (!dias||(data>=inicio&&data<=fim))
  }).sort((a,b)=>b.data.localeCompare(a.data))
}
export function converter(t, moeda='BRL', taxaDestino=1) {
  if(t.moeda===moeda) return t.valor
  const taxa=t.moeda==='BRL'?1:Number(t.cotacao)
  if(!(taxa>0)||!Number.isFinite(taxa)||!(taxaDestino>0)||!Number.isFinite(taxaDestino)) return null
  const n=Math.round(t.valor/escala(t.moeda)*taxa/taxaDestino*escala(moeda))
  return Number.isSafeInteger(n)?n:null
}
export function sinal(t) { return t.tipo==='entrada'||t.tipo==='estorno'?1:-1 }
export function resumir(ts,moeda='BRL',taxaDestino=1) {
  return ts.reduce((r,t)=> {
    if(t.tipo==='transferencia'){r.transferencias++;return r}
    const v=converter(t,moeda,taxaDestino)
    if(v===null){r.semCotacao++;return r}
    if(t.moeda!==moeda)r.convertidas++
    if(t.tipo==='entrada')r.entradas+=v
    else r.saidas+=t.tipo==='estorno'?-v:v
    r.resultado=r.entradas-r.saidas
    return r
  },{entradas:0,saidas:0,resultado:0,transferencias:0,convertidas:0,semCotacao:0})
}
export function agruparPorData(ts) {
  const grupos=new Map()
  for(const t of [...ts].sort((a,b)=>b.data.localeCompare(a.data))){const d=t.data.slice(0,10); if(!grupos.has(d))grupos.set(d,[]);grupos.get(d).push(t)}
  return [...grupos.entries()]
}
export function formatarDia(data) { return new Intl.DateTimeFormat('pt-BR',{weekday:'long',day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(data+'T12:00:00Z')) }
export function editarLancamento(anterior,alteracoes) {
  if(anterior.origem==='importada') return {...anterior,categoria:alteracoes.categoria??anterior.categoria,observacao:alteracoes.observacao??anterior.observacao}
  return {...anterior,...alteracoes,id:anterior.id,origem:anterior.origem}
}
