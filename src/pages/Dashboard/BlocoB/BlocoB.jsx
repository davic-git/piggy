import styles from './BlocoB.module.css'
import Faturas from './Faturas'
import Metas from './Metas'
import Reservas from './Reservas'
import CategoriasOrcamento from './CategoriasOrcamento'
import TransacoesRecentes from './TransacoesRecentes'
import EntradasSaidas from './EntradasSaidas'

export default function BlocoB() {
    return (
        <>
        <h2 className={styles.tituloMobile}>Seus módulos</h2>
        <div className={styles.bloco}>
            <EntradasSaidas className={styles.span8} />

            <Faturas className={styles.span4} />

            <CategoriasOrcamento className={styles.span5} />

            <TransacoesRecentes className={styles.span7} />

            <Reservas className={styles.span6} />

            <Metas className={styles.span6} />

        </div>
        </>
    )
}