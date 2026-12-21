import { FaChevronUp } from 'react-icons/fa6'
import { person, socialLinks } from '../../data/profile'
import { SocialIcon } from '../SocialIcon/SocialIcon'
import styles from './Footer.module.css'

export function Footer({ year }: { year: number }) {
  return (
    <footer className={styles.footer}>
      <a href="#inicio" className={styles.goTop} aria-label="Voltar ao topo">
        <FaChevronUp aria-hidden />
      </a>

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

      <ul className={styles.copyright}>
        <li>
          &copy; {year} {person.name}
        </li>
        <li>
          Feito com React e TypeScript ·{' '}
          <a href={person.repositoryUrl} target="_blank" rel="noopener">
            código-fonte
            <span className="visually-hidden"> (abre em nova aba)</span>
          </a>
        </li>
      </ul>
    </footer>
  )
}
