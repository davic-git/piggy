import { ArrowDownLeft,ArrowUpRight,ArrowLeftRight,MoreHorizontal } from 'lucide-react'
import { converter,formatarValor,obterNomeConta,sinal } from './calculos'
import styles from './ListaTransacoes.module.css'
export default function LinhaTransacao({t,contas,categorias,moeda,taxa,marcada,ativa,onMarcar,onAbrir,onCategoria,ocultar}) {
 const Icone=t.tipo==='transferencia'?ArrowLeftRight:sinal(t)>0?ArrowDownLeft:ArrowUpRight
 const classe=t.tipo==='transferencia'?styles.neutro:t.tipo==='estorno'?styles.neutro:t.tipo==='entrada'?styles.entrada:styles.saida
 const valor=converter(t,moeda,taxa), convertida=t.moeda!==moeda
 return <tr className={ativa?styles.ativa:''}>
 <td className={styles.check}><input type="checkbox" aria-label={`Selecionar ${t.descricao}`} checked={marcada} onChange={onMarcar}/></td>
 <td><button type="button" className={styles.descricao} onClick={onAbrir}><span className={`${styles.icone} ${classe}`}><Icone size={16}/></span><span><strong>{t.descricao}</strong><small>{t.data.slice(11,16)}{t.detalhe?` · ${t.detalhe}`:''}{t.origem==='manual'?' · Criada por você':''}</small></span></button></td>
 <td><select className={styles.categoria} aria-label={`Categoria de ${t.descricao}`} value={t.categoria} onChange={e=>onCategoria(e.target.value)}>{categorias.map(c=><option key={c}>{c}</option>)}</select></td>
 <td className={styles.conta}>{obterNomeConta(contas,t.contaId)}{t.destinoId&&` → ${obterNomeConta(contas,t.destinoId)}`}</td>
 <td className={`${styles.valor} ${classe}`}><span>{ocultar?'••••':valor===null?'Sem cotação':`${convertida?'≈ ':''}${sinal(t)>0?'+':'−'}${formatarValor(valor,moeda)}`}</span>{convertida&&!ocultar&&<small>{formatarValor(t.valor,t.moeda)}{t.moeda!=='BRL'&&t.cotacao?` · 1 ${t.moeda} = R$ ${t.cotacao.toLocaleString('pt-BR',{maximumFractionDigits:6})}`:''}</small>}</td>
 <td><button type="button" className={styles.mais} aria-label={`Detalhes de ${t.descricao}`} onClick={onAbrir}><MoreHorizontal size={18}/></button></td>
 </tr>
}
