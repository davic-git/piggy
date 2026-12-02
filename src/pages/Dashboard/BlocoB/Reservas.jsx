import { IconeNova } from '../../../components/icons/Icones'

import Card from '../../../components/ui/Card'
import Button from '../../../components/ui/Button'
import Valor from '../../../components/ui/Valor'

import { reservas, HOJE } from '../../../data/dashboard'

import {
  calcularPercentual,
  calcularResumoReservas,
} from '../calculos'

import styles from './Reservas.module.css'

export default function Reservas({ className }) {
    const { total, variacaoMes } =
     calcularResumoReservas(reservas)

    const mesAtual = HOJE.toLocaleDateString('pt-BR', {
        month: 'long'
    })

    return (
        <Card
        titulo="Reservas"
        lateral={
            <Button icon={IconeNova}>Guardar</Button>
        }
        rodapeInfo={`${reservas.length} ${
            reservas.length === 1 ? 'reserva' : 'reservas'
        }`}
        link={{
            to: '/reserves',
            texto: 'Ver reservas',
        }}
         className={className}
    >
        <div className={styles.conteudo}>
            <div className={styles.resumo}>
                <div className={styles.total}>
                    <Valor centavos={total}></Valor>
                </div>

                <span 
                    className={
                        variacaoMes < 0
                        ? styles.negativo
                        : styles.positivo
                    }>
                        {variacaoMes > 0 ? '+' : ''}
                        <Valor centavos={variacaoMes}/>
                        {' em '}
                        {mesAtual}
                </span>
            </div>

            <div className={styles.barra} aria-hidden="true">
                {reservas.map((reserva) => (
                    <div
                        key={reserva.id}
                        className={`${styles.segmento} ${styles[reserva.cor]}`}
                        style={{
                            width: `${calcularPercentual(
                                reserva.centavos,
                                total
                            )}%`,
                        }}
                    />
                ))}
            </div>

            <ul className={styles.lista}>
                {reservas.map((reserva) => {
                    const percentual = calcularPercentual(
                        reserva.centavos,
                        total
                    )

                    return (
                        <li
                            key={reserva.id}
                            className={styles.item}
                        >
                            <span
                                className={`${styles.indicador} ${styles[reserva.cor]}`}
                                aria-hidden="true"
                            />

                            <span className={styles.nome}>
                                {reserva.nome}
                            </span>

                            <span className={styles.percentual}>
                                {Math.round(percentual)}%
                            </span>

                            <span className={styles.valor}>
                                <Valor centavos={reserva.centavos} />
                            </span>
                        </li>
                    )
                })}
            </ul>
        </div>
    </Card>
    )
}