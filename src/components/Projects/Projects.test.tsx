import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { projects } from '../../data/projects'
import { Projects } from './Projects'

describe('Projects', () => {
  it('lista um card por projeto', () => {
    render(<Projects />)
    expect(screen.getAllByRole('button', { name: /.+/, expanded: undefined })).toHaveLength(
      projects.length,
    )
  })

  it('abre os detalhes no modal e fecha pelo botão', async () => {
    const user = userEvent.setup()
    render(<Projects />)

    await user.click(screen.getByRole('button', { name: /Projudi — TJGO/ }))

    const dialog = screen.getByRole('dialog', { name: 'Projudi — TJGO' })
    expect(dialog).toHaveAttribute('open')
    expect(within(dialog).getByRole('heading', { name: 'Projudi — TJGO' })).toHaveFocus()
    expect(within(dialog).getByText('TypeScript')).toBeInTheDocument()
    expect(within(dialog).getByText(/internos da instituição/)).toBeInTheDocument()

    await user.click(within(dialog).getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('mostra o link externo quando o projeto tem código público', async () => {
    const user = userEvent.setup()
    render(<Projects />)
    await user.click(screen.getByRole('button', { name: /Este portfólio/ }))
    const dialog = screen.getByRole('dialog', { name: 'Este portfólio' })
    expect(within(dialog).getByRole('link', { name: /Código no GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/higornobrega/higornobrega.github.io',
    )
  })
})
