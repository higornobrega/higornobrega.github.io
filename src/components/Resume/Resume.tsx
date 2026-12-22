import { education, experiences, skills, skillsIntro } from '../../data/profile'
import { ExperienceItem } from './ExperienceItem'
import styles from './Resume.module.css'
import { ResumeBlock } from './ResumeBlock'

export function Resume() {
  return (
    <section id="curriculo" className={styles.resume} aria-label="Currículo">
      <ResumeBlock id="experiencia-titulo" title="Experiência">
        {experiences.map((experience) => (
          <ExperienceItem key={experience.organization} experience={experience} />
        ))}
      </ResumeBlock>

      <ResumeBlock id="formacao-titulo" title="Formação">
        {education.map((item) => (
          <article key={item.course} className={styles.item}>
            <h3>{item.course}</h3>
            <p className={styles.info}>
              {item.institution} <span aria-hidden>&bull;</span>{' '}
              <span className={styles.date}>{item.period}</span>
            </p>
            {item.note && <p className={styles.summary}>{item.note}</p>}
          </article>
        ))}
      </ResumeBlock>

      <ResumeBlock id="competencias-titulo" title="Competências">
        <p className={styles.intro}>{skillsIntro}</p>
        <div className={styles.skills}>
          {skills.map((group) => (
            <article key={group.title} className={styles.skill}>
              <h3>{group.title}</h3>
              <ul className={styles.tags} aria-label={`Tecnologias de ${group.title}`}>
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              {group.context && <p className={styles.skillContext}>{group.context}</p>}
            </article>
          ))}
        </div>
      </ResumeBlock>
    </section>
  )
}
