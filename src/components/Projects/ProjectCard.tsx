import { FaPlus } from 'react-icons/fa6'
import type { Project } from '../../data/types'
import { ProjectCover } from './ProjectCover'
import styles from './Projects.module.css'

interface ProjectCardProps {
  project: Project
  onOpen: (project: Project) => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <button
      type="button"
      className={styles.card}
      onClick={() => onOpen(project)}
      aria-haspopup="dialog"
    >
      <ProjectCover project={project} />
      <span className={styles.meta}>
        <span className={styles.metaTitle}>{project.title}</span>
        <span className={styles.metaCategory}>{project.category}</span>
      </span>
      <span className={styles.overlay} aria-hidden>
        <FaPlus />
      </span>
    </button>
  )
}
