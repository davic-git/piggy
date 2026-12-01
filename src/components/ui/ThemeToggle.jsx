
import { useContext } from 'react'
import { Sun, Moon } from 'lucide-react'
import { ThemeContext } from '../../lib/theme-context'

import styles from './ThemeToggle.module.css'

export default function ThemeToggle({ compacto = false }) {
  const { theme, alternar } = useContext(ThemeContext)

  const temaEscuro = theme === 'dark'

  const descricao = temaEscuro
    ? 'Ativar tema claro'
    : 'Ativar tema escuro'

  return (
    <button
      type="button"
      className={`${styles.botao} ${
        compacto ? styles.compacto : ''
      }`}
      onClick={alternar}
      aria-label={descricao}
      title={descricao}
    >
      {temaEscuro
        ? <Sun size={19} strokeWidth={1.8} aria-hidden="true" />
        : <Moon size={19} strokeWidth={1.8} aria-hidden="true" />
      }
    </button>
  )
}
