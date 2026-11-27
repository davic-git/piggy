
import { useState } from 'react'

import Card from '../../../components/ui/Card'
import Valor from '../../../components/ui/Valor'
import GraficoEntradasSaidas from './GraficoEntradasSaidas'

import {
  fluxoMes,
  fluxoMesAnterior,
  historicoFluxo,
  HOJE,
} from '../../../data/dashboard'

import { calcularResumoFluxo } from '../calculos'

import styles from './EntradasSaidas.module.css'

function formatarVariacao(valor) {
  if (valor === null) return '—'

  return `${valor.toLocaleString('pt-BR', {
    maximumFractionDigits: 0,
    signDisplay: 'exceptZero',
  })}%`
}

export default function EntradasSaidas({ className }) {
  const [mostrarTabela, setMostrarTabela] = useState(false)

  const resumo = calcularResumoFluxo(
    fluxoMes,
    fluxoMesAnterior
  )

  const mesAtual = HOJE.toLocaleDateString('pt-BR', {
    month: 'long',
  })

  const dataAnterior = new Date(
    HOJE.getFullYear(),
    HOJE.getMonth() - 1,
    1
  )

  const mesAnterior = dataAnterior.toLocaleDateString(
    'pt-BR',
    { month: 'long' }
  )

  const mesAnteriorCurto = dataAnterior.toLocaleDateString(
    'pt-BR',
    { month: 'short' }
  )

  return (
    <Card
      titulo="Entradas x saídas"
      lateral={`${mesAtual} até o dia ${HOJE.getDate()}, comparado ao mesmo período de ${mesAnterior}`}
      rodapeInfo={
        <button
          type="button"
          className={styles.alternar}
          onClick={() =>
            setMostrarTabela((anterior) => !anterior)
          }
          aria-pressed={mostrarTabela}
        >
          {mostrarTabela
            ? 'Ver gráfico'
            : 'Ver em tabela'}
        </button>
      }
      link={{
        to: '/analytics',
        texto: 'Ver análises',
      }}
      className={className}
    >
      <div className={styles.conteudo}>
        <div className={styles.indicadores}>

          {/* Entradas */}
          <div className={styles.indicador}>
            <div className={styles.label}>
              <span className={styles.corEntrada} />
              Entradas
            </div>

            <div className={styles.valor}>
              <Valor centavos={resumo.entradas} />
            </div>

            <span className={styles.variacao}>
              {formatarVariacao(resumo.variacaoEntradas)}
              {' vs '}
              {mesAnteriorCurto}
            </span>
          </div>

          {/* Saídas */}
          <div className={styles.indicador}>
            <div className={styles.label}>
              <span className={styles.corSaida} />
              Saídas
            </div>

            <div className={styles.valor}>
              <Valor centavos={resumo.saidas} />
            </div>

            <span className={styles.variacao}>
              {formatarVariacao(resumo.variacaoSaidas)}
              {' vs '}
              {mesAnteriorCurto}
            </span>
          </div>

          {/* Resultado */}
          <div className={styles.indicador}>
            <div className={styles.label}>
              Resultado
            </div>

            <div className={styles.valor}>
              <Valor centavos={resumo.resultado} />
            </div>

            <span className={styles.variacao}>
              <Valor
                centavos={resumo.variacaoResultado}
                sinal={true}
              />
              {' vs '}
              {mesAnteriorCurto}
            </span>
          </div>

        </div>

        {/* Alternância entre tabela e gráfico */}
        {mostrarTabela ? (
          <div className={styles.tabelaContainer}>
            <table className={styles.tabela}>
              <thead>
                <tr>
                  <th scope="col">Mês</th>
                  <th scope="col">Entradas</th>
                  <th scope="col">Saídas</th>
                  <th scope="col">Resultado</th>
                </tr>
              </thead>

              <tbody>
                {historicoFluxo.map((item) => (
                  <tr key={item.id}>
                    <td>{item.mes}</td>

                    <td className={styles.entrada}>
                      <Valor centavos={item.entradas} />
                    </td>

                    <td className={styles.saida}>
                      <Valor centavos={item.saidas} />
                    </td>

                    <td>
                      <Valor
                        centavos={item.entradas - item.saidas}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <GraficoEntradasSaidas 
            dados={historicoFluxo} />
        )}
      </div>
    </Card>
  )
}