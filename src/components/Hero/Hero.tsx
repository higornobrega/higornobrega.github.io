import { FaCircleChevronDown } from 'react-icons/fa6'
import { person, socialLinks } from '../../data/profile'
import { SocialIcon } from '../SocialIcon/SocialIcon'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <header id="inicio" className={styles.hero}>
      <div className={styles.banner}>
        <h1 className={styles.title}>{person.name}</h1>
        <p className={styles.lead}>
          Sou desenvolvedor Web, de uma cidadezinha no interior do RN. Gosto de transformar
          problemas em projetos simples e intuitivos. <a href="#sobre">Conheça meu trabalho</a>.
        </p>
        <hr className={styles.divider} />
        <ul className={styles.social}>
          {socialLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                aria-label={link.label}
                rel="me noopener"
                target={link.id === 'email' ? undefined : '_blank'}
              >
                <SocialIcon id={link.id} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <a href="#sobre" className={styles.scrollDown} aria-label="Ir para a seção Sobre">
        <FaCircleChevronDown aria-hidden />
      </a>
    </header>
  )
}
