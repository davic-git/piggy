import { Wallet, CreditCard, Landmark, Plus } from 'lucide-react'
import { contarLancamentos, obterNomeConta } from './calculos'
import styles from './ContasCartoes.module.css'
export default function ContasCartoes({contas,transacoes,contaSelecionada,onSelecionarConta,onAdicionarConta}) {
  const itens=[{id:'todas',instituicao:'Todas'},...contas]
  return <section className={styles.secao}>
    <div className={styles.header}><div><h2>Contas e cartões</h2><p>Mostrando {contaSelecionada==='todas'?'todas as contas e cartões':obterNomeConta(contas,contaSelecionada)}</p></div>
      <button type="button" className={styles.adicionar} onClick={onAdicionarConta}><Plus size={16}/> Adicionar cartão ou conta</button>
    </div>
    <div className={styles.grid}>{itens.map(c=>{
      const todas=c.id==='todas', ativa=c.id===contaSelecionada
      const Icone=todas?Wallet:c.tipo==='cartao'?CreditCard:Landmark
      const tipo=todas?`${contas.length} contas e cartões`:c.tipo==='cartao'?'Cartão de crédito':c.moeda==='GBP'?'Conta em libras':c.moeda==='USD'?'Conta em dólar':c.tipo==='poupanca'?'Conta poupança':c.tipo==='pagamento'?'Conta de pagamento':'Conta corrente'
      return <button key={c.id} type="button" aria-pressed={ativa} className={`${styles.card} ${ativa?styles.selecionado:''}`} onClick={()=>onSelecionarConta(c.id)} title={todas?'Todas':obterNomeConta(contas,c.id)}>
        <span className={styles.icone}><Icone size={17}/></span><span className={styles.informacoes}><strong>{todas?'Todas':obterNomeConta(contas,c.id)}</strong><span>{tipo} · {contarLancamentos(transacoes,c.id)} lançamentos</span><small>{todas?'Transferências entre suas contas':c.manual?'Conta manual, sem conexão':`Atualizado ${c.ultimaAtualizacao?.toLowerCase()||'—'} (demo)`}</small></span>
      </button>
    })}</div>
  </section>
}
