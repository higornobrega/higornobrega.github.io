import { useEffect, useRef } from 'react'
import { FaArrowUpRightFromSquare, FaTag } from 'react-icons/fa6'
import type { Project } from '../../data/types'
import { ProjectCover } from './ProjectCover'
import styles from './ProjectDialog.module.css'

interface ProjectDialogProps {
  project: Project | null
  onClose: () => void
}

/** Detalhes do projeto em um `<dialog>` nativo: foco preso, Esc fecha e o foco volta ao card. */
export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project && !dialog.open) {
      dialog.showModal()
      // Foco no título (padrão APG para conteúdo longo): o leitor de tela anuncia o projeto
      // e o modal abre mostrando o topo, não o botão do fim.
      titleRef.current?.focus()
    }
    if (!project && dialog.open) dialog.close()
  }, [project])

  return (
    // Clique no fundo escurecido fecha; no teclado, o Esc nativo do <dialog> faz o mesmo.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="projeto-titulo"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {project && (
        <div className={styles.box}>
          <ProjectCover project={project} compact />

          <div className={styles.description}>
            <h3 id="projeto-titulo" ref={titleRef} tabIndex={-1} className={styles.title}>
              {project.title}
            </h3>
            <p className={styles.categories}>
              <FaTag aria-hidden /> {project.category}
            </p>
            <p>{project.context}</p>

            <h4>O que fiz</h4>
            <ul className={styles.list}>
              {project.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h4>Tecnologias</h4>
            <ul className={styles.stack}>
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            {project.note && <p className={styles.note}>{project.note}</p>}
          </div>

          <div className={styles.links}>
            {project.links?.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener">
                {link.label} <FaArrowUpRightFromSquare aria-hidden />
                <span className="visually-hidden"> (abre em nova aba)</span>
              </a>
            ))}
            <button type="button" className={styles.close} onClick={onClose}>
              Fechar
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
