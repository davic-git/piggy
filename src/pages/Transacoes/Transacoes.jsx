import { useEffect,useState } from 'react'
import { IconeImportar, IconeNova } from '../../components/icons/Icones'
import Header from '../../components/layout/Header/Header'
import { categorias } from '../../data/categorias'
import { useTransacoes,adicionarConta,adicionarTransacoes,salvarTransacao,alterarCategoria,excluirTransacao } from '../../lib/transacoesStore'
import { buscarCotacao } from '../../services/cambio'
import { TAXAS_DEMO,filtrarTransacoes,obterNomeConta,subtrairDias,normalizar } from './calculos'
import ContasCartoes from './ContasCartoes'
import FiltrosTransacoes from './FiltrosTransacoes'
import SeletorMoeda from './SeletorMoeda'
import ResumoTransacoes from './ResumoTransacoes'
import ListaTransacoes from './ListaTransacoes'
import PainelLancamento from './PainelLancamento'
import ModalContaCartao from './ModalContaCartao'
import ImportarExtrato from './ImportarExtrato'
import Dialogo from './Dialogo'
import f from './Formulario.module.css'
import styles from './Transacoes.module.css'
const DIA_DEMO='2026-11-11'
export default function Transacoes(){
 const {contas,transacoes}=useTransacoes()
 const [conta,setConta]=useState('todas'),[busca,setBusca]=useState(''),[dias,setDias]=useState(7),[categoria,setCategoria]=useState('todas'),[tipo,setTipo]=useState('todos'),[moeda,setMoeda]=useState('BRL'),[selecionadas,setSelecionadas]=useState([]),[modal,setModal]=useState(null),[mensagem,setMensagem]=useState(''),[taxas,setTaxas]=useState({}),[manual,setManual]=useState(''),[erroTaxa,setErroTaxa]=useState(''),[ocultar,setOcultar]=useState(false)
 const fim=transacoes.reduce((max,t)=>t.data.slice(0,10)>max?t.data.slice(0,10):max,DIA_DEMO)
 const inicio=dias?subtrairDias(fim,dias-1):null
 const periodo=dias?`Últimos ${dias} dias`:'Todos os períodos'
 const chave=`${moeda}:${fim}`, registro=taxas[chave]
 const taxa=moeda==='BRL'?1:registro?.cotacao??(fim===DIA_DEMO?TAXAS_DEMO[moeda]:null)
 const fonte=moeda==='BRL'?'BRL':registro?.fonte??(taxa?'Demonstração Figma · 11 nov. 2026':'')
 const carregando=moeda!=='BRL'&&!registro&&moeda!=='UYU'
 useEffect(()=>{
  if(moeda==='BRL'||registro||moeda==='UYU')return
  const ctrl=new AbortController();let ativo=true
  buscarCotacao(moeda,fim,{signal:ctrl.signal}).then(r=>{if(ativo)setTaxas(prev=>({...prev,[chave]:{cotacao:r.cotacao,fonte:`${r.fonteCotacao} · ${r.dataCotacao}`}}))}).catch(e=>{if(ativo)setTaxas(prev=>({...prev,[chave]:{erro:e.message}}))})
  return()=>{ativo=false;ctrl.abort()}
 },[moeda,fim,chave,registro])
 const filtradas=filtrarTransacoes(transacoes,{conta,busca,dias,categoria,tipo,fim})
 const nomeConta=obterNomeConta(contas,conta)
 const marcadas=selecionadas.filter(id=>filtradas.some(t=>t.id===id))
 const ativa=modal?.tipo==='editar'?transacoes.find(t=>t.id===modal.id):null
 function fechar(){setModal(null)}
 function aviso(texto,salvo=true){setMensagem(texto+(salvo?'':' Armazenamento local indisponível: alterações só nesta sessão.'))}
 function escolherConta(id){setConta(id);setSelecionadas([])}
 function marcar(id){setSelecionadas(prev=>prev.includes(id)?prev.filter(v=>v!==id):[...prev,id])}
 function marcarTodas(){setSelecionadas(marcadas.length===filtradas.length?[]:filtradas.map(t=>t.id))}
 function salvar(dados){const salvo=ativa?salvarTransacao(ativa.id,dados):adicionarTransacoes([{...dados,id:crypto.randomUUID(),origem:'manual'}]);aviso(ativa?'Lançamento atualizado.':'Transação criada.',salvo);fechar()}
 function salvarConta(c){const salvo=adicionarConta(c);escolherConta(c.id);aviso('Conta ou cartão cadastrado.',salvo);fechar()}
 function excluir(t){if(t.origem==='manual'&&window.confirm('Excluir esta transação?')){aviso('Transação excluída.',excluirTransacao(t.id));fechar()}}
 function aplicarParecidas(t,c){const ids=transacoes.filter(x=>normalizar(x.descricao)===normalizar(t.descricao)).map(x=>x.id);if(window.confirm(`Aplicar a categoria a ${ids.length} lançamento(s) com a mesma descrição?`))aviso('Categoria atualizada.',alterarCategoria(ids,c))}
 function abrirTaxa(){setManual(taxa?String(taxa):'');setErroTaxa('');setModal({tipo:'taxa'})}
 function salvarTaxa(e){e.preventDefault();const n=Number(manual.trim().replace(',','.'));if(!Number.isFinite(n)||n<=0){setErroTaxa('Informe uma taxa positiva.');return}setTaxas(prev=>({...prev,[chave]:{cotacao:n,fonte:`Taxa manual de visualização · ${fim}`}}));fechar()}
 const subtitle=`${inicio?new Date(inicio+'T12:00:00').toLocaleDateString('pt-BR')+' a ':''}${new Date(fim+'T12:00:00').toLocaleDateString('pt-BR')} · dados locais`
 return <section className={styles.pagina}>
 <Header title="Transações" subtitle={subtitle} actions={<div className={styles.acoes}><button type="button" className={styles.secundario} onClick={()=>setModal({tipo:'extrato'})}><IconeImportar size={16}/> Importar extrato</button><button type="button" className={styles.primario} onClick={()=>setModal({tipo:'nova'})}><IconeNova size={16}/> Nova transação</button></div>}/>
 <div className={styles.contas}><ContasCartoes contas={contas} transacoes={transacoes} contaSelecionada={conta} onSelecionarConta={escolherConta} onAdicionarConta={()=>setModal({tipo:'conta'})}/></div>
 <div className={styles.filtros}><FiltrosTransacoes busca={busca} setBusca={v=>{setBusca(v);setSelecionadas([])}} dias={dias} setDias={v=>{setDias(v);setSelecionadas([])}} categoria={categoria} setCategoria={v=>{setCategoria(v);setSelecionadas([])}} tipo={tipo} setTipo={v=>{setTipo(v);setSelecionadas([])}} categorias={categorias}/></div>
 <div className={styles.moedas}><SeletorMoeda moeda={moeda} onChange={setMoeda} taxa={taxa} fonte={fonte} carregando={carregando} erro={registro?.erro??(moeda==='UYU'?'UYU: cotação manual':'')} onTaxaManual={abrirTaxa}/></div>
 <div className={styles.auxiliar}><span>Dados de demonstração e lançamentos locais · sem conexão bancária</span><button type="button" onClick={()=>setOcultar(v=>!v)}>{ocultar?'Mostrar valores':'Ocultar valores'}</button></div>
 {mensagem&&<div role="status" className={styles.mensagem}>{mensagem}<button type="button" onClick={()=>setMensagem('')} aria-label="Dispensar mensagem">×</button></div>}
 <ResumoTransacoes transacoes={filtradas} moeda={moeda} taxa={taxa} periodo={periodo} nomeConta={nomeConta} ocultar={ocultar}/>
 <ListaTransacoes transacoes={filtradas} contas={contas} categorias={categorias} moeda={moeda} taxa={taxa} selecionadas={marcadas} onMarcar={marcar} onMarcarTodas={marcarTodas} onLimparSelecao={()=>setSelecionadas([])} onCategoria={(id,c)=>aviso('Categoria atualizada.',alterarCategoria([id],c))} onCategoriaGrupo={c=>{aviso('Categorias atualizadas.',alterarCategoria(marcadas,c));setSelecionadas([])}} onAbrir={t=>setModal({tipo:'editar',id:t.id})} ativo={ativa?.id} periodo={periodo} nomeConta={nomeConta} mais={Boolean(dias&&transacoes.some(t=>t.data.slice(0,10)<inicio))} onMais={()=>setDias(d=>d+7)} ocultar={ocultar}/>
 {modal?.tipo==='conta'&&<ModalContaCartao onClose={fechar} onSalvar={salvarConta}/>}
 {modal?.tipo==='extrato'&&<ImportarExtrato contas={contas} transacoes={transacoes} categorias={categorias} onClose={fechar} onImportar={lista=>{aviso(`${lista.length} lançamento(s) importado(s).`,adicionarTransacoes(lista));setDias(0);fechar()}}/>}
 {(modal?.tipo==='nova'||ativa)&&<PainelLancamento key={ativa?.id??'nova'} transacao={ativa} contas={contas} categorias={categorias} contaInicial={conta} dataInicial={fim} onSalvar={salvar} onClose={fechar} onExcluir={excluir} onAplicarParecidas={aplicarParecidas} ocultar={ocultar}/>}
 {modal?.tipo==='taxa'&&<Dialogo titulo={`Cotação de visualização · ${moeda}`} onClose={fechar}><form className={f.form} onSubmit={salvarTaxa}><p className={f.nota}>Informe reais por uma unidade de {moeda}. Esta taxa de referência é usada para converter o total exibido, não muda os valores originais.</p><label>Taxa em BRL<input required inputMode="decimal" value={manual} onChange={e=>setManual(e.target.value)}/></label>{erroTaxa&&<p role="alert" className={f.erro}>{erroTaxa}</p>}<div className={f.acoes}><button type="button" className={f.secundario} onClick={fechar}>Cancelar</button><button type="submit" className={f.primario}>Aplicar</button></div></form></Dialogo>}
 </section>
}
