
import { IconeMarcar } from '../../../components/icons/Icones'

import Card from '../../../components/ui/Card'
import Valor from '../../../components/ui/Valor'
import BarraProgresso from '../../../components/ui/BarraProgresso'

import { metas, HOJE } from '../../../data/dashboard'

import {
  calcularPercentual,
  obterEstadoMeta,
  calcularResumoMetas,
} from '../calculos'

import styles from './Metas.module.css'

function formatarPrazo(data) {
  const mes = data.toLocaleDateString('pt-BR', {
    month: 'short',
  })

  return `${mes} ${data.getFullYear()}`
}

const textosEstado = {
  'no-ritmo': 'No ritmo',
  atrasada: 'Atrasada',
  concluida: 'Concluída',
}

export default function Metas({ className }) {
  const resumo = calcularResumoMetas(metas, HOJE)

  const metasVisiveis = metas.slice(0, 3)

  return (
    <Card
      titulo="Metas"
      lateral={`${resumo.emAndamento} em andamento`}
      rodapeInfo={`${resumo.concluidasNoAno} ${
        resumo.concluidasNoAno === 1
          ? 'concluída'
          : 'concluídas'
      } este ano`}
      link={{ to: '/goals', texto: 'Ver metas' }}
      className={className}
    >
      <div className={styles.lista}>
        {metasVisiveis.map((meta) => {
          const percentual = calcularPercentual(
            meta.guardado,
            meta.objetivo
          )

          const estado = obterEstadoMeta(meta)

          return (
            <article
              key={meta.id}
              className={styles.meta}
            >
              <div className={styles.header}>
                <span className={styles.nome}>
                  {meta.nome}
                </span>

                <span
                  className={`${styles.status} ${styles[estado]}`}
                >
                  {estado === 'concluida' && (
                    <IconeMarcar size={12} />
                  )}

                  {textosEstado[estado]}
                </span>
              </div>

              <BarraProgresso
                valor={meta.guardado}
                maximo={meta.objetivo}
                estado={
                  estado === 'atrasada'
                    ? 'acima'
                    : 'normal'
                }
              />

              <div className={styles.detalhes}>
                <span className={styles.valores}>
                  <strong>
                    <Valor centavos={meta.guardado} />
                  </strong>

                  {' de '}

                  <Valor centavos={meta.objetivo} />

                  {' · '}
                  {Math.round(percentual)}%
                </span>

                <span className={styles.prazo}>
                  até {formatarPrazo(meta.prazo)}

                  {meta.reserva &&
                    ` · reserva ${meta.reserva}`}
                </span>
              </div>
            </article>
          )
        })}
      </div>
    </Card>
  )
}
