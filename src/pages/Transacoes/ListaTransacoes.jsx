import { Fragment, useState } from 'react'
import { agruparPorData,formatarDia,formatarValor,resumir } from './calculos'
import LinhaTransacao from './LinhaTransacao'
import styles from './ListaTransacoes.module.css'
export default function ListaTransacoes({transacoes,contas,categorias,moeda,taxa,selecionadas,onMarcar,onMarcarTodas,onLimparSelecao,onCategoria,onCategoriaGrupo,onAbrir,ativo,periodo,nomeConta,mais,onMais,ocultar}) {
 const [selecionando,setSelecionando]=useState(false)
 const modoSelecao=selecionando||selecionadas.length>0
 const grupos=agruparPorData(transacoes), todas=transacoes.length>0&&transacoes.every(t=>selecionadas.includes(t.id))
 return <section className={styles.card} aria-label="Lista de transações">
 <div className={styles.mobileSelecao}><button type="button" onClick={()=>{if(modoSelecao){if(selecionadas.length>0)onLimparSelecao?.();setSelecionando(false)}else setSelecionando(true)}} aria-pressed={modoSelecao}>{modoSelecao?'Sair da seleção':'Selecionar'}</button>{modoSelecao&&<button type="button" onClick={onMarcarTodas} disabled={!transacoes.length}>{todas?'Desmarcar todas':'Selecionar todas'}</button>}</div>
 {selecionadas.length>0&&<div className={styles.lote}><strong>{selecionadas.length} selecionados</strong><label>Alterar categoria <select value="" onChange={e=>e.target.value&&onCategoriaGrupo(e.target.value)}><option value="">Escolher…</option>{categorias.map(c=><option key={c}>{c}</option>)}</select></label></div>}
 <div className={styles.scroll}><table className={styles.tabela}><thead><tr><th><input type="checkbox" aria-label="Selecionar todos os lançamentos visíveis" checked={todas} onChange={onMarcarTodas} disabled={!transacoes.length}/></th><th>Descrição · mais recentes primeiro</th><th>Categoria</th><th>Conta</th><th className={styles.valor}>Valor em {moeda}</th><th><span className={styles.sr}>Ações</span></th></tr></thead><tbody>
 {grupos.map(([dia,lista])=>{const r=resumir(lista,moeda,taxa);return <Fragment key={dia}><tr className={styles.grupo}><td colSpan={6}><div><span>{formatarDia(dia)}</span><small><span className={styles.contagemGrupo}>{lista.length} lançamentos · </span>{ocultar?'••••':`${r.convertidas?'≈ ':''}${r.resultado>=0?'+':'−'}${formatarValor(Math.abs(r.resultado),moeda)}`}{r.semCotacao?' (parcial)':''}</small></div></td></tr>{lista.map(t=><LinhaTransacao key={t.id} t={t} contas={contas} categorias={categorias} moeda={moeda} taxa={taxa} marcada={selecionadas.includes(t.id)} ativa={ativo===t.id} onMarcar={()=>onMarcar(t.id)} onAbrir={()=>onAbrir(t)} onCategoria={c=>onCategoria(t.id,c)} ocultar={ocultar} modoSelecao={modoSelecao}/>)}</Fragment>})}
 {!transacoes.length&&<tr><td colSpan={6} className={styles.vazio}>Nenhum lançamento encontrado. Altere os filtros ou crie uma transação.</td></tr>}
 </tbody></table></div><footer className={styles.footer}><span>{transacoes.length} lançamentos · {periodo} · {nomeConta}</span>{mais&&<button type="button" onClick={onMais}>Carregar 7 dias anteriores</button>}</footer>
 </section>
}
