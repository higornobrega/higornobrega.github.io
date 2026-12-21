import { FaDownload, FaLocationDot } from 'react-icons/fa6'
import profilePhoto from '../../assets/images/profile-240.webp'
import { about, person, socialLinks, whatsapp } from '../../data/profile'
import { withYears } from '../../lib/career'
import { SocialIcon } from '../SocialIcon/SocialIcon'
import styles from './About.module.css'

const email = socialLinks.find((link) => link.id === 'email')
const contacts = [whatsapp, ...(email ? [email] : [])]

interface AboutProps {
  years: number
}

export function About({ years }: AboutProps) {
  return (
    <section id="sobre" className={styles.about} aria-labelledby="sobre-titulo">
      <div className={`container ${styles.grid}`}>
        <img
          className={styles.photo}
          src={profilePhoto}
          alt={`Foto de ${person.name}`}
          width={120}
          height={120}
          loading="lazy"
          decoding="async"
        />

        <div className={styles.main}>
          <h2 id="sobre-titulo">Sobre mim</h2>
          {about.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{withYears(paragraph, years)}</p>
          ))}

          <div className={styles.contactRow}>
            <div>
              <h3 id="contato">Contato</h3>
              <address className={styles.address}>
                <span className={styles.name}>{person.name}</span>
                <span>
                  <FaLocationDot aria-hidden /> {person.location}
                </span>
                <span>{person.availability}</span>
                <ul className={styles.contacts}>
                  {contacts.map((contact) => (
                    <li key={contact.id}>
                      <a
                        href={contact.href}
                        rel="noopener"
                        target={contact.id === 'email' ? undefined : '_blank'}
                      >
                        <SocialIcon id={contact.id} />
                        <span>
                          <span className="visually-hidden">{contact.label}: </span>
                          {contact.display}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </address>
            </div>

            <div className={styles.download}>
              <a
                className={`button ${styles.resumeButton}`}
                href={person.resumeUrl}
                target="_blank"
                rel="noopener"
              >
                <FaDownload aria-hidden />
                Currículo
                <span className="visually-hidden"> (abre em nova aba)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
