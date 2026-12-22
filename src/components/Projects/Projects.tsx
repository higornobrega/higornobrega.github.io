import { useState } from 'react'
import { projects, projectsIntro } from '../../data/projects'
import type { Project } from '../../data/types'
import { ProjectCard } from './ProjectCard'
import { ProjectDialog } from './ProjectDialog'
import styles from './Projects.module.css'

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <section id="projetos" className={styles.projects} aria-labelledby="projetos-titulo">
      <div className="container">
        <h2 id="projetos-titulo" className={styles.title}>
          Projetos e estudos de caso
        </h2>
        <p className={styles.intro}>{projectsIntro}</p>

        <ul className={styles.grid}>
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} onOpen={setSelected} />
            </li>
          ))}
        </ul>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
