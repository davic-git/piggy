// Taxa BRL por unidade da moeda. UYU nao consta na lista documentada.
const cache = new Map()
export async function buscarCotacao(moeda,data,{signal}={}) {
  if(moeda==='BRL')return {cotacao:1,dataCotacao:data,fonteCotacao:'BRL'}
  if(!['USD','GBP','JPY'].includes(moeda))throw new Error('Moeda sem cobertura nesta API. Informe a cotação manualmente.')
  const chave=`${moeda}:${data}`
  if(cache.has(chave))return cache.get(chave)
  const r=await fetch(`https://brasilapi.com.br/api/cambio/v1/cotacao/${moeda}/${data}`,{signal})
  if(!r.ok)throw new Error(`Cotação indisponível (${r.status}).`)
  const json=await r.json()
  const lista=Array.isArray(json.cotacoes)?json.cotacoes:[]
  const boletim=lista.filter(c=>Number(c.cotacaoVenda)>0).sort((a,b)=>String(b.dataHoraCotacao).localeCompare(String(a.dataHoraCotacao))).find(c=>c.tipoBoletim==='Fechamento') ?? lista.filter(c=>Number(c.cotacaoVenda)>0).sort((a,b)=>String(b.dataHoraCotacao).localeCompare(String(a.dataHoraCotacao)))[0]
  if(!boletim || !Number.isFinite(Number(boletim.cotacaoVenda)))throw new Error('Sem cotação válida para a data.')
  const valor={cotacao:Number(boletim.cotacaoVenda),dataCotacao:String(boletim.dataHoraCotacao||json.data||data).slice(0,10),fonteCotacao:'BrasilAPI / PTAX (referência)'}
  cache.set(chave,valor)
  return valor
}
