import { IconeEntrada, IconeMais, IconeSaida, IconeTransacoes } from '../../components/icons/Icones'
import { converter,formatarValor,obterNomeConta,sinal } from './calculos'
import styles from './ListaTransacoes.module.css'
export default function LinhaTransacao({t,contas,categorias,moeda,taxa,marcada,ativa,onMarcar,onAbrir,onCategoria,ocultar,modoSelecao=false}) {
 const Icone=t.tipo==='transferencia'?IconeTransacoes:sinal(t)>0?IconeEntrada:IconeSaida
 const classe=t.tipo==='transferencia'?styles.neutro:t.tipo==='estorno'?styles.neutro:t.tipo==='entrada'?styles.entrada:styles.saida
 const valor=converter(t,moeda,taxa), convertida=t.moeda!==moeda
 const sinalTexto=sinal(t)>0?'+':'−'
 const exibido=ocultar?'••••':valor===null?'Sem cotação':`${convertida?'≈ ':''}${sinalTexto}${formatarValor(valor,moeda)}`
 const original=`${sinalTexto}${formatarValor(t.valor,t.moeda)}`
 return <tr className={`${styles.linhaLancamento} ${ativa?styles.ativa:''}`}>
 <td className={styles.check}><input type="checkbox" aria-label={`Selecionar ${t.descricao}`} checked={marcada} onChange={onMarcar}/></td>
 <td><button type="button" className={styles.descricao} onClick={onAbrir}><span className={`${styles.icone} ${classe}`}><Icone size={16}/></span><span><strong>{t.descricao}</strong><small>{t.data.slice(11,16)}{t.detalhe?` · ${t.detalhe}`:''}{t.origem==='manual'?' · Criada por você':''}</small></span></button></td>
 <td><select className={styles.categoria} aria-label={`Categoria de ${t.descricao}`} value={t.categoria} onChange={e=>onCategoria(e.target.value)}>{categorias.map(c=><option key={c}>{c}</option>)}</select></td>
 <td className={styles.conta}>{obterNomeConta(contas,t.contaId)}{t.destinoId&&` → ${obterNomeConta(contas,t.destinoId)}`}</td>
 <td className={`${styles.valor} ${classe}`}><span>{ocultar?'••••':valor===null?'Sem cotação':`${convertida?'≈ ':''}${sinal(t)>0?'+':'−'}${formatarValor(valor,moeda)}`}</span>{convertida&&!ocultar&&<small>{formatarValor(t.valor,t.moeda)}{t.moeda!=='BRL'&&t.cotacao?` · 1 ${t.moeda} = R$ ${t.cotacao.toLocaleString('pt-BR',{maximumFractionDigits:6})}`:''}</small>}</td>
 <td><button type="button" className={styles.mais} aria-label={`Detalhes de ${t.descricao}`} onClick={onAbrir}><IconeMais size={18}/></button></td>
 <td className={styles.mobileCell} colSpan={6}>
  <div className={styles.mobileLinha}>
   {modoSelecao&&<input type="checkbox" aria-label={`Selecionar ${t.descricao}`} checked={marcada} onChange={onMarcar}/>}
   <button type="button" className={styles.mobileLancamento} onClick={onAbrir}>
    <span className={`${styles.icone} ${classe}`}><Icone size={16} aria-hidden="true"/></span>
    <span className={styles.mobileTexto}><strong>{t.descricao}</strong><small>{t.categoria} · {t.data.slice(11,16)}{t.detalhe?` · ${t.detalhe}`:''}{t.origem==='manual'?' · Criada por você':''}</small></span>
    <span className={`${styles.mobileValor} ${classe}`}><span>{exibido}</span>{convertida&&!ocultar&&<small>{original}</small>}</span>
   </button>
  </div>
 </td>
 </tr>
}
