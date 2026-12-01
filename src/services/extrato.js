import { MOEDAS,TIPOS,lerValor,dataValida } from '../pages/Transacoes/calculos.js'
// CSV UTF-8 delimitado por ponto e virgula, aspas duplas suportadas.
export function lerCSV(texto){
  const linhas=[]; let linha=[],campo='',aspas=false
  const s=texto.replace(/^\uFEFF/,'')
  for(let i=0;i<s.length;i++){
    const c=s[i]
    if(c==='"'){if(aspas&&s[i+1]==='"'){campo+='"';i++}else aspas=!aspas}
    else if(!aspas&&c===';'){linha.push(campo);campo=''}
    else if(!aspas&&(c==='\n'||c==='\r')){if(c==='\r'&&s[i+1]==='\n')i++;linha.push(campo);if(linha.some(v=>v.trim()))linhas.push(linha);linha=[];campo=''}
    else campo+=c
  }
  if(aspas)throw new Error('CSV com aspas não fechadas.')
  linha.push(campo);if(linha.some(v=>v.trim()))linhas.push(linha)
  return linhas
}
export function interpretarExtrato(texto,contaId,categorias){
  const [cab,...linhas]=lerCSV(texto)
  const esperado=['data','descricao','tipo','valor','moeda','categoria','cotacao']
  if(!cab||cab.length!==esperado.length||cab.some((v,i)=>v.trim().toLowerCase()!==esperado[i]))throw new Error('Cabeçalho inválido. Use o modelo CSV fornecido.')
  if(!linhas.length)throw new Error('Nenhum lançamento no arquivo.')
  return linhas.map((l,i)=>{
    const [data,descricao,tipo,valor,moeda,categoria,cotacao]=l.map(v=>v.trim())
    const n=lerValor(valor,moeda)
    const taxa=moeda==='BRL'?1:Number(String(cotacao).replace(',','.'))
    if(l.length!==7||!dataValida(data)||!descricao||!Object.hasOwn(TIPOS,tipo)||tipo==='transferencia'||!MOEDAS.includes(moeda)||n===null||!categorias.includes(categoria)||!Number.isFinite(taxa)||taxa<=0)throw new Error(`Dados inválidos na linha ${i+2}.`)
    return {id:crypto.randomUUID(),data:data.length===16?data+':00':data,descricao,tipo,valor:n,moeda,categoria,cotacao:taxa,contaId,origem:'importada',observacao:'',detalhe:'Importada de CSV',dataCotacao:data.slice(0,10),fonteCotacao:moeda==='BRL'?'BRL':'Informada no extrato'}
  })
}
export function chaveExtrato(t){return JSON.stringify([t.contaId,t.data.slice(0,16),t.descricao.trim(),t.tipo,t.valor,t.moeda])}
