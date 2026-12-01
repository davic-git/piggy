export async function buscarBancos({signal}={}) {
  const resposta=await fetch('https://brasilapi.com.br/api/banks/v1',{signal})
  if(!resposta.ok) throw new Error(`Falha na consulta (${resposta.status}).`)
  const dados=await resposta.json()
  if(!Array.isArray(dados))throw new Error('Resposta inválida da API.')
  return dados.filter(b=>b.name && (b.ispb!=null||b.code!=null)).sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'))
}
