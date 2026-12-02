import { useEffect } from 'react'
import { NavLink, useOutletContext } from 'react-router-dom'
import { IconeAjuda, IconeAjustes, IconeAvisos, IconeIdioma, IconeMenu, IconeNova } from '../../icons/Icones'
import { footerItems } from '../Sidebar/navItems'
import { useTheme } from '../../../hooks/useTheme'
import logoLight from '../../../assets/brand/piggy-logo-light.svg' // logo clara, para fundo escuro
import logoDark from '../../../assets/brand/piggy-logo-dark.svg' // logo escura, para fundo claro
import simboloLight from '../../../assets/brand/piggy-simbolo-light.svg' // focinho claro, para fundo escuro
import simboloDark from '../../../assets/brand/piggy-simbolo-dark.svg' // focinho escuro, para fundo claro
import ThemeToggle from '../../ui/ThemeToggle'
import styles from './Header.module.css'

function abrirPatrono() {
  console.info('Patrono: conversa ainda não implementada')
}

const NOTIFICACOES = 3

function Notificacoes() {
  return (
    <button
      type="button"
      className={styles.iconBtn}
      aria-label={NOTIFICACOES > 0 ? `Notificações, ${NOTIFICACOES} novas` : 'Notificações'}
    >
      <IconeAvisos size={19} aria-hidden="true" />
      {NOTIFICACOES > 0 && (
        <span className={styles.badge} aria-hidden="true">{NOTIFICACOES}</span>
      )}
    </button>
  )
}

function PatronoBar() {
  useEffect(() => {
    function aoApertarTecla(evento) {
      if ((evento.ctrlKey || evento.metaKey) && evento.key.toLowerCase() === 'k') {
        evento.preventDefault()
        abrirPatrono()
      }
    }
    window.addEventListener('keydown', aoApertarTecla)
    return () => window.removeEventListener('keydown', aoApertarTecla)
  }, [])

  return (
    <button
      type="button"
      className={styles.patrono}
      onClick={abrirPatrono}
      aria-label="Pergunte ao Patrono, atalho Ctrl K"
      aria-keyshortcuts="Control+K"
    >
      <IconeNova size={16} className={styles.patronoIcon} aria-hidden="true" />
      <span className={styles.patronoLabel}>Pergunte ao Patrono</span>
      <kbd className={styles.kbd}>Ctrl K</kbd>
    </button>
  )
}

function MobileTop() {
  const { theme } = useTheme()
  const logo = theme === 'dark' ? logoLight : logoDark
  const simbolo = theme === 'dark' ? simboloLight : simboloDark
  const configuracoes = footerItems.find(item => item.label.toLowerCase().includes('configura'))
  const ajuda = footerItems.find(item => item.label.toLowerCase().includes('ajuda'))

  return (
    <div className={styles.mobileTop}>
      <NavLink to="/" className={styles.mobileLogo} aria-label="Piggy — Dashboard">
        {/* O <picture> deixa o próprio navegador escolher a imagem pelo tamanho
            da tela: até 460px usa só o símbolo (focinho), acima usa a logo. */}
        <picture>
          <source media="(max-width: 460px)" srcSet={simbolo} />
          <img src={logo} alt="Piggy" />
        </picture>
      </NavLink>
      <div className={styles.mobileUtilities}>
        <Notificacoes />
        {configuracoes && (
          <NavLink to={configuracoes.to} className={styles.iconBtn} aria-label="Configurações" title="Configurações">
            <IconeAjustes size={20} aria-hidden="true" />
          </NavLink>
        )}
        {ajuda && (
          <NavLink to={ajuda.to} className={styles.iconBtn} aria-label="Ajuda" title="Ajuda">
            <IconeAjuda size={20} aria-hidden="true" />
          </NavLink>
        )}
      </div>
    </div>
  )
}

export default function Header({ title, subtitle, actions }) {
  const layout = useOutletContext()

  return (
    <header className={styles.header}>
      <MobileTop />
      <div className={styles.titleGroup}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>

      <PatronoBar />

      <div className={styles.actionBar}>
        <div className={styles.actions}>
          {actions && <div className={styles.pageActions}>{actions}</div>}
          <div className={styles.desktopUtilities}>
            <Notificacoes />
            <ThemeToggle />
            <button type="button" className={styles.iconBtn} aria-label="Idioma: Português (Brasil)">
              <IconeIdioma size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
        {layout?.abrirMenu && (
          <button
            type="button"
            className={styles.menuBtn}
            onClick={layout.abrirMenu}
            aria-label="Abrir menu de navegação"
            aria-haspopup="dialog"
            aria-controls="menu-mobile"
            aria-expanded={layout.menuAberto}
          >
            <IconeMenu size={22} aria-hidden="true" />
            <span>Menu</span>
          </button>
        )}
      </div>
    </header>
  )
}
