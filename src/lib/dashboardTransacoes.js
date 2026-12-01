import { useTransacoes } from './transacoesStore'
import { resumir } from '../pages/Transacoes/calculos'
// Use a mesma fonte de dados em qualquer card do Dashboard.
export function useResumoTransacoesMes(mes='2026-11'){
 const {transacoes}=useTransacoes()
 const lista=transacoes.filter(t=>t.data.startsWith(mes))
 return {...resumir(lista,'BRL',1),quantidade:lista.length,transacoes:lista}
}
