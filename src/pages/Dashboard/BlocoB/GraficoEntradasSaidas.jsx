import { useEffect, useRef, useState } from 'react'

import Valor from '../../../components/ui/Valor'
import styles from './GraficoEntradasSaidas.module.css'

export default function GraficoEntradasSaidas({ dados }) {
  const container = useRef(null)
  const [larguraMobile, setLarguraMobile] = useState(null)

  useEffect(() => {
    const elemento = container.current
    if (!elemento) return
    const media = window.matchMedia('(max-width: 768px)')
    function atualizar() {
      const medida = Math.floor(elemento.clientWidth)
      setLarguraMobile(media.matches && medida > 0 ? Math.max(200, Math.min(medida, 600)) : null)
    }
    atualizar()
    const observer = new ResizeObserver(atualizar)
    observer.observe(elemento)
    media.addEventListener('change', atualizar)
    return () => {
      observer.disconnect()
      media.removeEventListener('change', atualizar)
    }
  }, [dados.length])

  if (dados.length === 0) {
    return <p>Sem dados para exibir.</p>
  }

  const largura = larguraMobile ?? 600
  const altura = larguraMobile ? 220 : 260

  const margem = {
    esquerda: larguraMobile ? 40 : 54,
    direita: larguraMobile ? 14 : 12,
    topo: 25,
    inferior: larguraMobile ? 44 : 53,
  }

  const larguraUtil =
    largura - margem.esquerda - margem.direita

  const alturaUtil =
    altura - margem.topo - margem.inferior

  // Encontra o maior valor financeiro do gráfico.
  const maiorValor = Math.max(
    ...dados.map((item) =>
      Math.max(item.entradas, item.saidas)
    )
  )

  // Arredonda o limite para múltiplos de R$ 5.000.
  const teto = Math.max(
    500000,
    Math.ceil(maiorValor / 500000) * 500000
  )

  const passo = larguraUtil / dados.length
  const larguraBarra = Math.min(22, passo * 0.4)

  // Escala horizontal.
  const x = (indice) =>
    margem.esquerda + passo * (indice + 0.5)

  // Escala vertical.
  const y = (valor) =>
    margem.topo +
    ((teto - valor) / (teto * 2)) * alturaUtil

  const zero = y(0)

  const marcas = [
    teto,
    teto / 2,
    0,
    -teto / 2,
    -teto,
  ]

  const ultimoIndice = dados.length - 1

  return (
    <div className={styles.container} ref={container}>
      <svg
        viewBox={`0 0 ${largura} ${altura}`}
        className={styles.grafico}
        role="img"
        aria-label="Gráfico mensal de entradas e saídas"
      >
        {/* Destaque do mês atual */}
        <rect
          x={x(ultimoIndice) - passo / 2 + 3}
          y={3}
          width={passo - 6}
          height={altura - 31}
          rx={8}
          className={styles.destaque}
        />

        {/* Linhas horizontais e escala */}
        {marcas.map((valor) => (
          <g key={valor}>
            <line
              x1={margem.esquerda}
              x2={largura - margem.direita}
              y1={y(valor)}
              y2={y(valor)}
              className={
                valor === 0
                  ? styles.linhaZero
                  : styles.linhaGrade
              }
            />

            <text
              x={margem.esquerda - 8}
              y={y(valor)}
              dy="0.35em"
              textAnchor="end"
              className={styles.eixo}
            >
              {valor === 0
                ? '0'
                : `${(Math.abs(valor) / 100000)
                    .toLocaleString('pt-BR')} mil`}
            </text>
          </g>
        ))}

        {/* Barras de entradas e saídas */}
        {dados.map((item, indice) => {
          const centro = x(indice)

          const atual = indice === ultimoIndice

          return (
            <g key={item.id}>
              {/* Entradas */}
              <rect
                x={centro - larguraBarra / 2}
                y={y(item.entradas)}
                width={larguraBarra}
                height={zero - y(item.entradas)}
                rx={3}
                className={styles.entrada}
              />

              {/* Saídas */}
              <rect
                x={centro - larguraBarra / 2}
                y={zero}
                width={larguraBarra}
                height={y(-item.saidas) - zero}
                rx={3}
                className={styles.saida}
              />

              {/* Nome do mês */}
              <text
                x={centro}
                y={altura - 10}
                textAnchor="middle"
                className={
                  atual
                    ? styles.mesAtual
                    : styles.eixo
                }
              >
                {item.mes}
              </text>

              {/* Valores do mês atual */}
              {atual && (
                <>
                  <foreignObject
                    x={Math.max(0, Math.min(centro - 44, largura - 88))}
                    y={y(item.entradas) - 20}
                    width={88}
                    height={18}
                  >
                    <div className={styles.rotuloValor}>
                      <Valor centavos={item.entradas} />
                    </div>
                  </foreignObject>

                  <foreignObject
                    x={Math.max(0, Math.min(centro - 44, largura - 88))}
                    y={y(-item.saidas) + 3}
                    width={88}
                    height={18}
                  >
                    <div className={styles.rotuloValor}>
                      <Valor centavos={item.saidas} />
                    </div>
                  </foreignObject>
                </>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
