import { formatarValor,resumir } from './calculos'
import styles from './ResumoTransacoes.module.css'
export default function ResumoTransacoes({transacoes,moeda,taxa,periodo,nomeConta,ocultar}) {
 const r=resumir(transacoes,moeda,taxa), aprox=r.convertidas?'≈ ':''
 const origens=transacoes.reduce((a,t)=>{if(t.tipo==='saida'||t.tipo==='estorno')a[t.moeda]=(a[t.moeda]||0)+(t.tipo==='estorno'?-t.valor:t.valor);return a},{})
 const dinheiro=v=>ocultar?'••••':formatarValor(v,moeda)
 const assinado=v=>`${v<0?'−':v>0?'+':''}${dinheiro(Math.abs(v))}`
 return <section className={styles.card} aria-label="Resumo financeiro">
 <div className={styles.grid}><div className={styles.contexto}><strong>{transacoes.length} lançamentos</strong><small>{periodo}<span className={styles.contaResumo}>, {nomeConta}</span></small></div><div><small>Entradas</small><strong className={styles.valor}>{aprox}{assinado(r.entradas)}</strong></div><div><small>Saídas<span className={styles.liquidas}> líquidas</span></small><strong className={styles.valor}>{aprox}{assinado(-r.saidas)}</strong></div><div><small>Resultado</small><strong className={styles.valor}>{aprox}{assinado(r.resultado)}</strong></div></div>
 <div className={styles.notas}>{r.convertidas>0&&<span>≈ Inclui {r.convertidas} valores convertidos por estimativa. </span>}{r.semCotacao>0&&<strong role="status">Total parcial: {r.semCotacao} sem cotação. </strong>}{Object.keys(origens).length>0&&<span className={styles.origens}>Saídas por moeda de origem: {ocultar?'••••':Object.entries(origens).map(([m,v])=>formatarValor(v,m)).join(' + ')}</span>}{r.transferencias>0&&<div>{r.transferencias} transferências entre suas contas ficam fora dos totais.</div>}</div>
 </section>
}
