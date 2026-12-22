import { useEffect, useId, useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { useNavAppearance } from '../../hooks/useNavAppearance'
import styles from './Nav.module.css'
import { NAV_SECTIONS } from './sections'

interface NavProps {
  activeId: string
}

export function Nav({ activeId }: NavProps) {
  const appearance = useNavAppearance()
  const [isOpen, setIsOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <nav className={`${styles.nav} ${styles[appearance]}`} aria-label="Principal">
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <FaXmark aria-hidden /> : <FaBars aria-hidden />}
        <span className="visually-hidden">{isOpen ? 'Fechar menu' : 'Abrir menu'}</span>
      </button>

      <ul id={menuId} className={`${styles.list} ${isOpen ? styles.open : ''}`}>
        {NAV_SECTIONS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={styles.link}
              aria-current={activeId === id ? 'location' : undefined}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
