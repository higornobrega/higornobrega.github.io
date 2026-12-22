import type { CSSProperties } from 'react'
import type { Project } from '../../data/types'
import { ProjectIcon } from './ProjectIcon'
import styles from './Projects.module.css'

/** Capa ilustrada do projeto (os trabalhos institucionais não têm telas públicas). */
export function ProjectCover({
  project,
  compact = false,
}: {
  project: Project
  compact?: boolean
}) {
  return (
    <div
      className={`${styles.cover} ${compact ? styles.coverCompact : ''}`}
      style={{ '--accent': project.accent } as CSSProperties}
      aria-hidden
    >
      <span className={styles.coverIcon}>
        <ProjectIcon name={project.icon} />
      </span>
    </div>
  )
}
