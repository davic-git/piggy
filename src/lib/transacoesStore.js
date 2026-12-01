import { useSyncExternalStore } from 'react'
import { contas as contasIniciais } from '../data/contas.js'
import { transacoes as transacoesIniciais } from '../data/transacoes.js'
import { editarLancamento } from '../pages/Transacoes/calculos.js'
const CHAVE='piggy-transacoes-v1'
const inicial={contas:contasIniciais,transacoes:transacoesIniciais}
function ler(){try{const v=JSON.parse(localStorage.getItem(CHAVE));if(Array.isArray(v?.contas)&&Array.isArray(v?.transacoes))return v}catch{/* sem armazenamento */}return inicial}
let estado=ler()
const ouvintes=new Set()
function subscribe(fn){ouvintes.add(fn);return ()=>ouvintes.delete(fn)}
function snapshot(){return estado}
function atualizar(novo){estado=novo;let salvo=true;try{localStorage.setItem(CHAVE,JSON.stringify(estado))}catch{salvo=false}ouvintes.forEach(fn=>fn());return salvo}
export function useTransacoes(){return useSyncExternalStore(subscribe,snapshot,snapshot)}
export function adicionarConta(conta){return atualizar({...estado,contas:[...estado.contas,conta]})}
export function adicionarTransacoes(lista){return atualizar({...estado,transacoes:[...estado.transacoes,...lista]})}
export function salvarTransacao(id,alteracoes){return atualizar({...estado,transacoes:estado.transacoes.map(t=>t.id===id?editarLancamento(t,alteracoes):t)})}
export function alterarCategoria(ids,categoria){return atualizar({...estado,transacoes:estado.transacoes.map(t=>ids.includes(t.id)?{...t,categoria}:t)})}
export function excluirTransacao(id){return atualizar({...estado,transacoes:estado.transacoes.filter(t=>t.id!==id||t.origem==='importada')})}
