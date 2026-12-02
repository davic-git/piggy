
import { IconeEntrada, IconeSaida } from '../../../components/icons/Icones'

import Card from '../../../components/ui/Card'
import Valor from '../../../components/ui/Valor'

import {
  transacoes,
  totalTransacoesMes,
  HOJE,
} from '../../../data/dashboard'

import {
  obterTransacoesRecentes,
} from '../calculos'

import styles from './TransacoesRecentes.module.css'

function formatarQuando(data, hoje) {
  const ontem = new Date(hoje)
  ontem.setDate(ontem.getDate() - 1)

  const horario = data.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })

  if (data.toDateString() === hoje.toDateString()) {
    return `Hoje, ${horario}`
  }

  if (data.toDateString() === ontem.toDateString()) {
    return `Ontem, ${horario}`
  }

  const dia = String(data.getDate()).padStart(2, '0')

  const mes = data.toLocaleDateString('pt-BR', {
    month: 'short',
  })

  return `${dia} ${mes}, ${horario}`
}

export default function TransacoesRecentes({ className }) {
  const recentes = obterTransacoesRecentes(transacoes)

  const mesAtual = HOJE.toLocaleDateString('pt-BR', {
    month: 'long',
  })

  return (
    <Card
      titulo="Transações recentes"
      lateral="Últimos lançamentos"
      rodapeInfo={`${recentes.length} de ${totalTransacoesMes} em ${mesAtual}`}
      link={{
        to: '/transactions',
        texto: 'Ver transações',
      }}
      className={className}
    >
      <div className={styles.container}>
        <table className={styles.tabela}>
          <thead>
            <tr>
              <th scope="col">Descrição</th>
              <th scope="col">Categoria</th>
              <th scope="col">Conta</th>
              <th scope="col">Quando</th>
              <th scope="col">Valor</th>
            </tr>
          </thead>

          <tbody>
            {recentes.map((transacao) => {
              const entrada = transacao.centavos > 0

              const Icone = entrada
                ? IconeEntrada
                : IconeSaida

              const tipo = entrada
                ? styles.entrada
                : styles.saida

              return (
                <tr key={transacao.id}>
                  <td>
                    <div className={styles.descricao}>
                      <span
                        className={`${styles.icone} ${tipo}`}
                        aria-hidden="true"
                      >
                        <Icone size={14} />
                      </span>

                      <span>
                        {transacao.descricao}
                      </span>
                    </div>
                  </td>

                  <td>{transacao.categoria}</td>

                  <td>{transacao.conta}</td>

                  <td>
                    {formatarQuando(transacao.data, HOJE)}
                  </td>

                  <td className={`${styles.valor} ${tipo}`}>
                    <Valor
                      centavos={transacao.centavos}
                      sinal={true}
                    />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <ul className={styles.listaMobile} aria-label="Transações recentes">
        {recentes.map((transacao) => {
          const entrada = transacao.centavos > 0
          const Icone = entrada ? IconeEntrada : IconeSaida
          const tipo = entrada ? styles.entrada : styles.saida
          return (
            <li key={transacao.id} className={styles.itemMobile}>
              <span className={`${styles.icone} ${tipo}`} aria-hidden="true"><Icone size={15} /></span>
              <div className={styles.infoMobile}>
                <span className={styles.nomeMobile}>{transacao.descricao}</span>
                <span className={styles.detalheMobile}>{transacao.categoria} · {transacao.conta}</span>
                <span className={styles.detalheMobile}>{formatarQuando(transacao.data, HOJE)}</span>
              </div>
              <span className={`${styles.valor} ${tipo}`}><Valor centavos={transacao.centavos} sinal={true} /></span>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}