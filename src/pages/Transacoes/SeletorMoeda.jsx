import { MOEDAS } from './calculos'
import styles from './SeletorMoeda.module.css'
export default function SeletorMoeda({moeda,onChange,taxa,fonte,carregando,erro,onTaxaManual}) {
 return <div className={styles.linha}><span>Valores em</span><div className={styles.grupo} role="group" aria-label="Moeda de visualização">{MOEDAS.map(m=><button type="button" key={m} aria-pressed={m===moeda} onClick={()=>onChange(m)}>{m}</button>)}</div>
 {moeda!=='BRL'&&<div className={styles.info} role="status">{carregando?'Consultando referência…':taxa?`1 ${moeda} = ${taxa} BRL · ${fonte}`:erro||'Sem cotação de referência'} {erro&&taxa&&` · ${erro}`} <button type="button" onClick={onTaxaManual}>Informar taxa</button></div>}</div>
}
