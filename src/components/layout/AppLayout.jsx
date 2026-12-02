import { useCallback, useEffect, useRef, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar/Sidebar'
import styles from './AppLayout.module.css'

export default function AppLayout() {
  const menuRef = useRef(null)
  const [menuAberto, setMenuAberto] = useState(false)

  function abrirMenu() {
    const menu = menuRef.current
    if (menu && !menu.open) {
      menu.showModal()
      setMenuAberto(true)
    }
  }

  const fecharMenu = useCallback(() => {
    if (menuRef.current?.open) menuRef.current.close()
    setMenuAberto(false)
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(max-width: 768px)')
    function aoRedimensionar() {
      if (!media.matches) fecharMenu()
    }
    media.addEventListener('change', aoRedimensionar)
    return () => media.removeEventListener('change', aoRedimensionar)
  }, [fecharMenu])

  return (
    <div className={styles.app}>
      <div className={styles.desktopSidebar}>
        <Sidebar />
      </div>
      <main className={styles.main}>
        <div className={styles.content}>
          <Outlet context={{ abrirMenu, menuAberto }} />
        </div>
      </main>
      <dialog
        ref={menuRef}
        id="menu-mobile"
        className={styles.drawer}
        aria-label="Menu de navegação"
        onClose={() => setMenuAberto(false)}
        onClick={evento => {
          if (evento.target === evento.currentTarget) fecharMenu()
        }}
      >
        <Sidebar mobile onClose={fecharMenu} onNavigate={fecharMenu} />
      </dialog>
    </div>
  )
}
