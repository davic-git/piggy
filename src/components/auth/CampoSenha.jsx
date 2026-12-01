
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

import styles from '../../styles/AuthForm.module.css'

export default function CampoSenha({
  id = 'senha',
  name = 'senha',
  autoComplete = 'current-password',
  value,
  onChange,
}) {
  const [mostrarSenha, setMostrarSenha] = useState(false)

  return (
    <div className={styles.campoSenha}>
      <input
        id={id}
        name={name}
        type={mostrarSenha ? 'text' : 'password'}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        required
      />

      <button
        type="button"
        className={styles.botaoOlho}
        aria-label={
          mostrarSenha
            ? 'Ocultar senha'
            : 'Mostrar senha'
        }
        aria-controls={id}
        aria-pressed={mostrarSenha}
        onClick={() => setMostrarSenha(
          anterior => !anterior
        )}
      >
        {mostrarSenha
          ? <EyeOff size={18} />
          : <Eye size={18} />}
      </button>
    </div>
  )
}
