import { act, fireEvent, render, screen } from '@testing-library/react'
import { principles } from '../../data/profile'
import { Principles, ROTATION_INTERVAL_MS } from './Principles'

const visibleSlide = () =>
  screen.getAllByRole('group', { hidden: true }).find((slide) => !slide.hidden)

describe('Principles', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('gira sozinho e para quando o usuário pausa', () => {
    render(<Principles />)
    expect(visibleSlide()).toHaveAccessibleName(`1 de ${principles.length}`)

    act(() => vi.advanceTimersByTime(ROTATION_INTERVAL_MS))
    expect(visibleSlide()).toHaveAccessibleName(`2 de ${principles.length}`)

    fireEvent.click(screen.getByRole('button', { name: 'Pausar rotação automática' }))
    act(() => vi.advanceTimersByTime(ROTATION_INTERVAL_MS * 3))
    expect(visibleSlide()).toHaveAccessibleName(`2 de ${principles.length}`)
    expect(screen.getByRole('button', { name: 'Retomar rotação automática' })).toBeInTheDocument()
  })

  it('permite escolher o slide pelos indicadores', () => {
    render(<Principles />)
    fireEvent.click(
      screen.getByRole('button', { name: `Mostrar princípio 3 de ${principles.length}` }),
    )
    expect(visibleSlide()).toHaveAccessibleName(`3 de ${principles.length}`)
    expect(
      screen.getByRole('button', { name: `Mostrar princípio 3 de ${principles.length}` }),
    ).toHaveAttribute('aria-current', 'true')
  })
})
