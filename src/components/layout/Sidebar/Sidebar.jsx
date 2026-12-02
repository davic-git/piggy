import { NavLink } from 'react-router-dom'
import { IconeFechar, IconeMenuLateral } from '../../icons/Icones'
import ThemeToggle from '../../ui/ThemeToggle'
import { navGroups, footerItems } from './navItems'
import { useTheme } from '../../../hooks/useTheme'
import logoLight from '../../../assets/brand/piggy-logo-light.svg' // logo clara, para fundo escuro
import logoDark from '../../../assets/brand/piggy-logo-dark.svg' // logo escura, para fundo claro
import avatar from '../../../assets/images/avatar.jpg'
import styles from './Sidebar.module.css'

function SidebarLink({ item, onNavigate }) {
  const Icon = item.icon

  return (
    <li>
      <NavLink
        to={item.to}
        onClick={onNavigate}
        end
        className={({ isActive }) =>
          isActive ? `${styles.link} ${styles.active}` : styles.link
        }
      >
        <Icon size={20} aria-hidden="true" />
        <span>{item.label}</span>
      </NavLink>
    </li>
  )
}

export default function Sidebar({ mobile = false, onClose, onNavigate }) {
  const { theme } = useTheme()
  const logo = theme === 'dark' ? logoLight : logoDark
  return (
    <aside className={`${styles.sidebar} ${mobile ? styles.mobile : ''}`} aria-label="Navegação principal">
      <header className={styles.header}>
        <NavLink to="/" className={styles.logo} onClick={onNavigate}>
          <img src={logo} alt="Piggy" />
        </NavLink>
        <button
          type="button"
          className={styles.collapseBtn}
          aria-label={mobile ? 'Fechar menu' : 'Recolher menu'}
          onClick={mobile ? onClose : undefined}
        >
          {mobile ? <IconeFechar size={20} /> : <IconeMenuLateral size={20} />}
        </button>
      </header>

      <nav className={styles.nav}>
        {navGroups.map((group) => (
          <div key={group.title} className={styles.group}>
            <h2 className={styles.groupName}>{group.title}</h2>
            <ul className={styles.items}>
              {group.items.map((item) => (
                <SidebarLink key={item.to} item={item} onNavigate={onNavigate} />
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <footer className={styles.footer}>
        <ul className={styles.items}>
          {footerItems.map((item) => (
            <SidebarLink key={item.to} item={item} onNavigate={onNavigate} />
          ))}
        </ul>

        {mobile && (
          <div className={styles.temaMobile}>
            <span>Tema</span>
            <ThemeToggle compacto />
          </div>
        )}

        <button type="button" className={styles.profile}>
          <img src={avatar} alt="" className={styles.avatar} />
          <div className={styles.profileInfo}>
            <p className={styles.profileUser}>Davi</p>
            <p className={styles.profilePlan}>Plano pessoal</p>
          </div>
        </button>
      </footer>
    </aside>
  )
}