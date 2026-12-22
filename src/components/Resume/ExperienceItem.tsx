import type { Experience } from '../../data/types'
import styles from './Resume.module.css'

export function ExperienceItem({ experience }: { experience: Experience }) {
  const { organization, location, roles, blocks = [] } = experience

  return (
    <article className={styles.item}>
      <h3>{organization}</h3>
      {roles.map((role) => (
        <div key={role.title}>
          <p className={styles.info}>
            {role.title} <span aria-hidden>&bull;</span>{' '}
            <span className={styles.date}>{role.period}</span>
          </p>
          {role.summary && <p className={styles.summary}>{role.summary}</p>}
        </div>
      ))}
      <p className={styles.location}>{location}</p>

      {blocks.map((block) => (
        <div key={block.title} className={styles.subBlock}>
          <h4>{block.title}</h4>
          <ul className={styles.bullets}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </article>
  )
}
