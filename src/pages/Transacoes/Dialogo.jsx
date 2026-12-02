import { useEffect,useRef } from 'react'
import { IconeFechar } from '../../components/icons/Icones'
import styles from './Dialogo.module.css'
export default function Dialogo({titulo,children,onClose,lateral=false}) {
 const ref=useRef(null)
 useEffect(()=>{
   const el=ref.current, anterior=document.activeElement
   el.showModal()
   return ()=>{if(el.open)el.close();if(anterior instanceof HTMLElement&&anterior.isConnected)anterior.focus()}
 },[])
 return <dialog ref={ref} className={`${styles.dialogo} ${lateral?styles.lateral:''}`} aria-label={titulo} onCancel={e=>{e.preventDefault();onClose()}}>
   <header className={styles.cabecalho}><h2>{titulo}</h2><button type="button" aria-label="Fechar painel" onClick={onClose}><IconeFechar size={19}/></button></header>
   {children}
 </dialog>
}
