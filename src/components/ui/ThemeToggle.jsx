
import { useContext } from 'react'
import { IconeLua, IconeSol } from '../icons/Icones'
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
        ? <IconeSol size={19} aria-hidden="true" />
        : <IconeLua size={19} aria-hidden="true" />
      }
    </button>
  )
}
