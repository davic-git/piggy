
import { useState } from 'react'
import { IconeMostrar, IconeOcultar } from '../icons/Icones'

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
          ? <IconeOcultar size={18} />
          : <IconeMostrar size={18} />}
      </button>
    </div>
  )
}
