import { IconeBanco, IconeCartao, IconeCarteira, IconeNova } from '../../components/icons/Icones'
import { contarLancamentos, obterNomeConta } from './calculos'
import styles from './ContasCartoes.module.css'
export default function ContasCartoes({contas,transacoes,contaSelecionada,onSelecionarConta,onAdicionarConta}) {
  const itens=[{id:'todas',instituicao:'Todas'},...contas]
  return <section className={styles.secao}>
    <div className={styles.header}><div><h2>Contas e cartões</h2><p>Mostrando {contaSelecionada==='todas'?'todas as contas e cartões':obterNomeConta(contas,contaSelecionada)}</p></div>
      <button type="button" className={styles.adicionar} onClick={onAdicionarConta} aria-label="Adicionar cartão ou conta"><IconeNova size={16} aria-hidden="true"/><span className={styles.adicionarDesktop}>Adicionar cartão ou conta</span><span className={styles.adicionarMobile}>Adicionar</span></button>
    </div>
    <div className={styles.grid}>{itens.map(c=>{
      const todas=c.id==='todas', ativa=c.id===contaSelecionada
      const Icone=todas?IconeCarteira:c.tipo==='cartao'?IconeCartao:IconeBanco
      const tipo=todas?`${contas.length} contas e cartões`:c.tipo==='cartao'?'Cartão de crédito':c.moeda==='GBP'?'Conta em libras':c.moeda==='USD'?'Conta em dólar':c.tipo==='poupanca'?'Conta poupança':c.tipo==='pagamento'?'Conta de pagamento':'Conta corrente'
      return <button key={c.id} type="button" aria-pressed={ativa} className={`${styles.card} ${ativa?styles.selecionado:''}`} onClick={()=>onSelecionarConta(c.id)} title={todas?'Todas':obterNomeConta(contas,c.id)}>
        <span className={styles.icone}><Icone size={17}/></span><span className={styles.informacoes}><strong>{todas?'Todas':obterNomeConta(contas,c.id)}</strong><span className={styles.detalhe}>{tipo} · {contarLancamentos(transacoes,c.id)} lançamentos</span><span className={styles.contagem}>{contarLancamentos(transacoes,c.id)}</span><small>{todas?'Transferências entre suas contas':c.manual?'Conta manual, sem conexão':`Atualizado ${c.ultimaAtualizacao?.toLowerCase()||'—'} (demo)`}</small></span>
      </button>
    })}</div>
  </section>
}
