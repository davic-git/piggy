
import mascote from '../../assets/mascots/piggy-auth.png'
import styles from './AuthPreview.module.css'

export default function AuthPreview() {
  return (
    <div className={styles.preview}>

      <img
        src={mascote}
        alt="Mascote Piggy utilizando o aplicativo no celular"
        className={styles.mascote}
        draggable={false}
      />

      <h2 className={styles.slogan}>
        <span>Know more.</span>
        <span>Live more.</span>
      </h2>

    </div>
  )
}
