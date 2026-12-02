import { useState,useRef,useEffect } from 'react'
import { IconeSeguranca } from '../../components/icons/Icones'
import { MOEDAS,TIPOS,escala,lerValor,dataValida,converter,formatarValor,obterNomeConta,sinal } from './calculos'
import { buscarCotacao } from '../../services/cambio'
import Dialogo from './Dialogo'
import s from './Formulario.module.css'
export default function PainelLancamento({transacao,contas,categorias,contaInicial,dataInicial,onSalvar,onClose,onExcluir,onAplicarParecidas,ocultar}) {
 const t=transacao, importada=t?.origem==='importada', nova=!t
 const [descricao,setDescricao]=useState(t?.descricao??''),[tipo,setTipo]=useState(t?.tipo??'saida'),[moeda,setMoeda]=useState(t?.moeda??contas.find(c=>c.id===contaInicial)?.moeda??'BRL'),[valor,setValor]=useState(t?String(t.valor/escala(t.moeda)).replace('.',','):''),[contaId,setContaId]=useState(t?.contaId??contas.find(c=>c.id===contaInicial)?.id??contas[0]?.id??''),[destinoId,setDestinoId]=useState(t?.destinoId??''),[categoria,setCategoria]=useState(t?.categoria??'Outros'),[data,setData]=useState(t?.data.slice(0,10)??dataInicial),[hora,setHora]=useState(t?.data.slice(11,16)??'12:00'),[observacao,setObservacao]=useState(t?.observacao??''),[taxa,setTaxa]=useState(t?.cotacao?String(t.cotacao):''),[fonte,setFonte]=useState(t?.fonteCotacao??''),[dataCotacao,setDataCotacao]=useState(t?.dataCotacao??''),[carregando,setCarregando]=useState(false),[erro,setErro]=useState('')
 const req=useRef(null), montado=useRef(true)
 useEffect(()=>{montado.current=true;return()=>{montado.current=false;req.current?.abort()}},[])
 function limparCotacao(){req.current?.abort();req.current=null;setCarregando(false);setTaxa('');setFonte('');setDataCotacao('')}
 function trocarMoeda(v){setMoeda(v);limparCotacao()}
 function trocarData(v){setData(v);limparCotacao()}
 async function consultar(){if(!dataValida(`${data}T${hora}`)){setErro('Informe data e hora válidas.');return}req.current?.abort();const ctrl=new AbortController();req.current=ctrl;setCarregando(true);setErro('');try{const r=await buscarCotacao(moeda,data,{signal:ctrl.signal});if(req.current===ctrl&&montado.current){setTaxa(String(r.cotacao));setFonte(r.fonteCotacao);setDataCotacao(r.dataCotacao)}}catch(e){if(req.current===ctrl&&montado.current&&!ctrl.signal.aborted)setErro(`${e.message} Informe a taxa manualmente.`)}finally{if(req.current===ctrl&&montado.current)setCarregando(false)}}
 const n=lerValor(valor,moeda), cotacao=moeda==='BRL'?1:Number(taxa.replace(',','.')), convertido=n===null?null:converter({valor:n,moeda,cotacao},'BRL',1)
 function enviar(e){e.preventDefault();setErro('');if(importada){onSalvar({categoria,observacao});return}
 const dataCompleta=`${data}T${hora}:00`
 if(!descricao.trim()||n===null||!contas.some(c=>c.id===contaId)||!dataValida(dataCompleta)||!Number.isFinite(cotacao)||cotacao<=0|| (tipo==='transferencia'&&(!destinoId||destinoId===contaId||(!contas.some(c=>c.id===destinoId)&&destinoId!=='reservas')))){setErro('Revise a descrição, valor, conta, data, destino e cotação.');return}
 const alteracoes={descricao:descricao.trim(),tipo,valor:n,moeda,contaId,destinoId:tipo==='transferencia'?destinoId:null,categoria:tipo==='transferencia'?'Transferência':categoria,data:dataCompleta,observacao,cotacao,fonteCotacao:moeda==='BRL'?'BRL':fonte||'Manual',dataCotacao:moeda==='BRL'?data:dataCotacao||data,detalhe:t?.detalhe??''}
 if(t){const anterior={valor:t.valor,moeda:t.moeda,cotacao:t.cotacao,data:t.data,fonteCotacao:t.fonteCotacao};alteracoes.historico=[...(t.historico??[]),{...anterior,alteradoEm:new Date().toISOString()}]}
 onSalvar(alteracoes)}
 return <Dialogo titulo={nova?'Nova transação':t.descricao} lateral onClose={onClose}><form className={s.form} onSubmit={enviar}>
 {!nova&&<p className={s.nota}>{importada?'🔒 Importada de extrato (ou exemplo)':'Criada por você'}</p>}
 <div className={s.valorBox}><span className={s.nota}>Valor em BRL</span><strong>{ocultar?'••••':convertido===null?'—':`${moeda==='BRL'?'':'≈ '}${sinal({tipo})>0?'+':'−'}${formatarValor(convertido)}`}</strong>{moeda!=='BRL'&&<p className={s.nota}>{ocultar?'••••':`Original: ${n===null?'—':formatarValor(n,moeda)} · ${cotacao>0?`1 ${moeda} = ${cotacao} BRL`: 'Sem cotação'}`}<br/>{fonte||'Cotação de referência'}{dataCotacao&&` · ${dataCotacao}`}. Não é o valor confirmado pelo banco.</p>}</div>
 {importada?<><div className={s.aviso}><IconeSeguranca size={17}/>Valor, data e descrição do extrato não podem ser editados. Categoria e observação ficam no Piggy.</div><dl className={s.dados}><div><dt>Conta</dt><dd>{obterNomeConta(contas,contaId)}</dd></div><div><dt>Data e hora</dt><dd>{data} · {hora}</dd></div><div><dt>Tipo</dt><dd>{TIPOS[tipo]}</dd></div></dl></>:<>
 <label>Descrição<input required value={descricao} onChange={e=>setDescricao(e.target.value)}/></label>
 <label>Tipo<select value={tipo} onChange={e=>{setTipo(e.target.value);if(e.target.value==='transferencia')setCategoria('Transferência');else if(categoria==='Transferência')setCategoria('Outros')}}>{Object.entries(TIPOS).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
 <div className={s.row}><label>Moeda<select value={moeda} onChange={e=>trocarMoeda(e.target.value)}>{MOEDAS.map(m=><option key={m}>{m}</option>)}</select></label><label>Valor<input required inputMode="decimal" value={valor} onChange={e=>setValor(e.target.value)} placeholder="0,00"/></label></div>
 <label>Conta<select required value={contaId} onChange={e=>setContaId(e.target.value)}>{contas.map(c=><option key={c.id} value={c.id}>{obterNomeConta(contas,c.id)}</option>)}</select></label>
 {tipo==='transferencia'&&<label>Conta de destino<select required value={destinoId} onChange={e=>setDestinoId(e.target.value)}><option value="">Selecione</option>{contas.filter(c=>c.id!==contaId).map(c=><option key={c.id} value={c.id}>{obterNomeConta(contas,c.id)}</option>)}<option value="reservas">Reservas</option></select></label>}
 <div className={s.row}><label>Data<input required type="date" value={data} onChange={e=>trocarData(e.target.value)}/></label><label>Hora<input required type="time" value={hora} onChange={e=>setHora(e.target.value)}/></label></div>
 {moeda!=='BRL'&&<><label>Cotação em BRL por unidade<input required inputMode="decimal" value={taxa} onChange={e=>{limparCotacao();setTaxa(e.target.value);setFonte('Manual');setDataCotacao(data)}} placeholder="Ex.: 5,42"/></label><button className={s.secundario} type="button" disabled={carregando||moeda==='UYU'} onClick={consultar}>{carregando?'Consultando…':'Consultar cotação histórica'}</button><p className={s.nota}>{moeda==='UYU'?'Informe manualmente: UYU não está na lista documentada.':'Se alterar a moeda ou data, consulte ou informe novamente a cotação.'}</p></>}
 </>}
 <label>Categoria<select disabled={!importada&&tipo==='transferencia'} value={categoria} onChange={e=>setCategoria(e.target.value)}>{categorias.map(c=><option key={c}>{c}</option>)}</select></label>
 {importada&&<button type="button" className={s.link} onClick={()=>onAplicarParecidas(t,categoria)}>Aplicar categoria aos outros lançamentos com a mesma descrição</button>}
 <label>Observação<textarea value={observacao} onChange={e=>setObservacao(e.target.value)} placeholder="Algo para lembrar sobre este lançamento"/></label>
 {erro&&<p className={s.erro} role="alert">{erro}</p>}
 <div className={s.acoes}>{!nova&&!importada&&<button className={s.perigo} type="button" onClick={()=>onExcluir(t)}>Excluir</button>}<button className={s.secundario} type="button" onClick={onClose}>Cancelar</button><button className={s.primario} type="submit" disabled={carregando}>{nova?'Criar transação':'Salvar alterações'}</button></div>
 </form></Dialogo>
}
