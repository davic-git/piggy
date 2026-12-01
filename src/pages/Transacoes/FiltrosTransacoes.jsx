import { Search } from 'lucide-react'
import { TIPOS } from './calculos'
import styles from './FiltrosTransacoes.module.css'
export default function FiltrosTransacoes({busca,setBusca,dias,setDias,categoria,setCategoria,tipo,setTipo,categorias}) {
 return <div className={styles.filtros}>
   <label className={styles.busca}><Search size={18} aria-hidden="true"/><input aria-label="Buscar transações" placeholder="Buscar por descrição, valor ou categoria" value={busca} onChange={e=>setBusca(e.target.value)}/></label>
   <label className={styles.select}>Período<select value={dias} onChange={e=>setDias(Number(e.target.value))} aria-label="Período"><option value={7}>Últimos 7 dias</option><option value={14}>Últimos 14 dias</option><option value={30}>Últimos 30 dias</option><option value={90}>Últimos 90 dias</option><option value={0}>Todos</option>{![0,7,14,30,90].includes(dias)&&<option value={dias}>Últimos {dias} dias</option>}</select></label>
   <label className={styles.select}>Categorias<select value={categoria} onChange={e=>setCategoria(e.target.value)}><option value="todas">Todas</option>{categorias.map(c=><option key={c}>{c}</option>)}</select></label>
   <label className={styles.select}>Tipo<select value={tipo} onChange={e=>setTipo(e.target.value)}><option value="todos">Todos</option>{Object.entries(TIPOS).map(([id,n])=><option key={id} value={id}>{n}</option>)}</select></label>
 </div>
}
