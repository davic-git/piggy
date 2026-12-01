import { useResumoTransacoesMes } from '../../lib/dashboardTransacoes'
import { formatarValor } from '../Transacoes/calculos'
// Integracao opcional: mostra apenas os lancamentos da fonte compartilhada.
// Nao soma aos mocks existentes, evitando dupla contagem.
export default function ResumoTransacoesCompartilhado({mes='2026-11',ocultar=false}){
 const r=useResumoTransacoesMes(mes)
 const dinheiro=v=>ocultar?'••••':formatarValor(v)
 return <section style={{padding:20,border:'1px solid var(--border-color-default)',borderRadius:16,background:'var(--bg-card-default)',color:'var(--text)'}}><h2 style={{fontFamily:'var(--font-display)',fontSize:18,margin:'0 0 12px'}}>Movimentações registradas · {mes}</h2><p>Entradas: {dinheiro(r.entradas)}</p><p>Saídas líquidas: {dinheiro(r.saidas)}</p><p>Resultado: {dinheiro(r.resultado)}</p><small style={{color:'var(--text-secondary)'}}>{r.quantidade} lançamentos · {r.convertidas?'inclui estimativas · ':''}{r.semCotacao?'total parcial · ':''}não inclui outros dados simulados do Dashboard.</small></section>
}
