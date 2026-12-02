import { Link } from 'react-router-dom'
import { IconeAvancar } from '../icons/Icones'
import styles from './Card.module.css'

export default function Card ({
    titulo,
    lateral,
    children,
    rodapeInfo,
    link,
    className = '',
}) {
    return (
        <section className={`${styles.card} ${className}`}>
            <header className={styles.header}>
                <h2 className={styles.titulo}>{titulo}</h2>

                {lateral && (
                    <div className={styles.lateral}></div>
                )}
            </header>

            <div className={styles.conteudo}>
                {children}
            </div>

            {(rodapeInfo || link) && (
                <footer className={styles.rodape}>
                    <div className={styles.rodapeInfo}>
                        {rodapeInfo}
                    </div>

                    {link && (
                        <Link to={link.to} className={styles.link}>
                            {link.texto}
                            <IconeAvancar size={14}/>
                        </Link>
                    )}
                </footer>
            )} 
        </section>
    )
}