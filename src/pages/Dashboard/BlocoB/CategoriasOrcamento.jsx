
import Card from '../../../components/ui/Card'
import Valor from '../../../components/ui/Valor'
import BarraProgresso from '../../../components/ui/BarraProgresso'

import {
  categorias,
  HOJE,
  FIM_DO_MES,
} from '../../../data/dashboard'

import {
  calcularResumoOrcamento,
} from '../calculos'

import styles from './CategoriasOrcamento.module.css'

export default function CategoriasOrcamento({ className }) {
  const {
    totalGasto,
    orcamentoTotal,
    acimaDoLimite,
    percentual,
    diasRestantes,
    valorPorDia,
  } = calcularResumoOrcamento(
    categorias,
    HOJE,
    FIM_DO_MES
  )

  const mesAtual = HOJE.toLocaleDateString('pt-BR', {
    month: 'long',
  })

  return (
    <Card
      titulo="Categorias e orçamento"
      lateral="Gasto / limite"
      rodapeInfo={`${categorias.length} categorias`}
      link={{
        to: '/categories',
        texto: 'Ajustar orçamento',
      }}
      className={className}
    >
      <div className={styles.conteudo}>
        <div className={styles.resumo}>
          <div className={styles.total}>
            <Valor centavos={totalGasto} />
          </div>

          <p className={styles.detalhe}>
            gastos em {mesAtual}

            {' · '}

            {acimaDoLimite} {
              acimaDoLimite === 1
                ? 'categoria'
                : 'categorias'
            } acima do limite
          </p>
        </div>

        <ul className={styles.lista}>
          {categorias.map((categoria) => {
            const acima =
              categoria.centavos > categoria.limite

            return (
              <li
                key={categoria.id}
                className={styles.categoria}
              >
                <div className={styles.linha}>
                  <span className={styles.nome}>
                    {categoria.nome}
                  </span>

                  <span className={styles.valores}>
                    <span
                      className={
                        acima
                          ? styles.acima
                          : styles.gasto
                      }
                    >
                      <Valor centavos={categoria.centavos} />
                    </span>

                    {' / '}

                    <Valor centavos={categoria.limite} />
                  </span>
                </div>

                <BarraProgresso
                  valor={categoria.centavos}
                  maximo={categoria.limite}
                  estado={acima ? 'acima' : 'normal'}
                />
              </li>
            )
          })}
        </ul>

        <div className={styles.orcamento}>
          <div className={styles.linha}>
            <span>Orçamento do mês</span>

            <span className={styles.percentual}>
              {percentual.toLocaleString('pt-BR', {
                maximumFractionDigits: 1,
              })}%
            </span>
          </div>

          <div className={styles.valorOrcamento}>
            <strong>
              <Valor centavos={totalGasto} />
            </strong>

            {' de '}

            <Valor centavos={orcamentoTotal} />
          </div>

          <BarraProgresso
            valor={totalGasto}
            maximo={orcamentoTotal}
            estado={
              percentual > 100 ? 'acima' : 'normal'
            }
          />

          <p className={styles.detalhe}>
            {diasRestantes} {
              diasRestantes === 1
                ? 'dia restante'
                : 'dias restantes'
            }

            {diasRestantes > 0 && (
              <>
                {' · '}
                <Valor centavos={valorPorDia} />
                {' por dia'}
              </>
            )}
          </p>
        </div>
      </div>
    </Card>
  )
}