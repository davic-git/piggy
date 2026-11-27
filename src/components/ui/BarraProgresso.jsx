import styles from './BarraProgresso.module.css'

export default function BarraProgresso({
    valor,
    maximo,
    estado = 'normal',
}) {
    const percentual = maximo > 0
    ? (valor / maximo) * 100
    : 0

    const largura = Math.min(100, Math.max(0, percentual))

    return (
        <div
        className={styles.barra}
        role="progressbar"
        aria-label="Progresso"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={largura}
        aria-valuetext={`${Math.round(percentual)}`}
        >
            <div
                className={`${styles.preenchimento} ${estado === 'acima' ? styles.acima : ''}`}
                style={{ width: `${largura}%`}}
            />
        </div>
    )
}