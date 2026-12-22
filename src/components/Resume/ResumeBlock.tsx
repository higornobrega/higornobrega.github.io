import type { ReactNode } from 'react'
import styles from './Resume.module.css'

interface ResumeBlockProps {
  id: string
  title: string
  children: ReactNode
}

/** Linha do currículo: título à esquerda (3 colunas) e conteúdo à direita (9 colunas). */
export function ResumeBlock({ id, title, children }: ResumeBlockProps) {
  return (
    <div className={`container ${styles.block}`}>
      <h2 id={id} className={styles.blockTitle}>
        <span>{title}</span>
      </h2>
      <div className={styles.main}>{children}</div>
    </div>
  )
}
