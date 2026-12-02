import { useContext } from 'react'
import { ThemeContext } from '../../lib/theme-context'

import { IconeIdioma, IconeSeguranca } from '../icons/Icones'
import { Link } from    'react-router-dom'

import logoLight from '../../assets/brand/piggy-logo-light.svg'
import logoDark from '../../assets/brand/piggy-logo-dark.svg'
import ThemeToggle from '../ui/ThemeToggle'
import AuthPreview from './AuthPreview'
import styles from './AuthLayout.module.css'

export default function AuthLayout({ children }) {

    const { theme } = useContext(ThemeContext)

    const logo = theme === 'dark'
        ? logoLight
        : logoDark

    return (
        <main className={styles.layout}>
            <section className={styles.painelEsquerdo}>
                <header className={styles.header}>
                    <Link to="/" className={styles.logo}>
                        <img src={logo} alt="Piggy" />
                    </Link>

                    <div className={styles.acoesHeader}>

                        <ThemeToggle compacto/>

                        <div className={styles.idioma}>
                            <IconeIdioma size={14}/>

                            <select aria-label="idioma">
                                <option value="pt-BR">
                                Português (Brasil)
                                </option>
                            </select>
                        </div>
                    </div>
                </header>

                <div className={styles.conteudo}>{children}</div>

                <footer className={styles.footer}>
                    <span className={styles.seguranca}>
                        <IconeSeguranca size={14} />
                        O Piggy nunca pede a senha do seu banco.
                    </span>
                </footer>
            </section>

            <aside className={styles.painelDireito}>
                <AuthPreview />
            </aside>
        </main>
    )
}