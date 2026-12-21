import { useState } from 'react'
import { FaPause, FaPlay, FaQuoteLeft } from 'react-icons/fa6'
import { principles } from '../../data/profile'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import styles from './Principles.module.css'
import { useRotation } from './useRotation'

export const ROTATION_INTERVAL_MS = 8000

/**
 * Carrossel no padrão da WAI-ARIA APG: pausa ao passar o mouse ou focar,
 * tem botão de pausa e não gira sozinho se o sistema pedir menos movimento.
 */
export function Principles() {
  const reducedMotion = usePrefersReducedMotion()
  const [pausedByUser, setPausedByUser] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const autoplayAllowed = !reducedMotion && !pausedByUser
  const running = autoplayAllowed && !hovered && !focused
  const [index, setIndex] = useRotation(principles.length, ROTATION_INTERVAL_MS, running)

  return (
    <section id="principios" className={styles.principles} aria-labelledby="principios-titulo">
      <div className={`container ${styles.grid}`}>
        <h2 id="principios-titulo" className={styles.title}>
          <FaQuoteLeft aria-hidden className={styles.quoteIcon} />
          <span>Como eu trabalho</span>
        </h2>

        <div
          className={styles.carousel}
          aria-roledescription="carrossel"
          aria-label="Princípios de trabalho"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
          }}
        >
          <div aria-live={running ? 'off' : 'polite'}>
            {principles.map((principle, i) => (
              <blockquote
                key={principle.text}
                className={styles.slide}
                // eslint-disable-next-line jsx-a11y/prefer-tag-over-role -- slide do carrossel da WAI-ARIA APG
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} de ${principles.length}`}
                hidden={i !== index}
              >
                <p>{principle.text}</p>
                <cite>{principle.pillar}</cite>
              </blockquote>
            ))}
          </div>

          <div className={styles.controls}>
            {!reducedMotion && (
              <button
                type="button"
                className={styles.pause}
                onClick={() => setPausedByUser((paused) => !paused)}
              >
                {pausedByUser ? <FaPlay aria-hidden /> : <FaPause aria-hidden />}
                <span className="visually-hidden">
                  {pausedByUser ? 'Retomar rotação automática' : 'Pausar rotação automática'}
                </span>
              </button>
            )}
            {principles.map((principle, i) => (
              <button
                key={principle.text}
                type="button"
                className={styles.dot}
                aria-current={i === index ? 'true' : undefined}
                aria-label={`Mostrar princípio ${i + 1} de ${principles.length}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
