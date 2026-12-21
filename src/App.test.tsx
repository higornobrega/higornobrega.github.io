import { render, screen, within } from '@testing-library/react'
import axe from 'axe-core'
import { App } from './App'

const NOW = new Date(2026, 11, 21)

describe('App', () => {
  it('mostra o nome e a apresentação no banner', () => {
    render(<App now={NOW} />)
    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('heading', { level: 1, name: 'Higor Nóbrega' })).toBeVisible()
    expect(banner).toHaveTextContent('Sou desenvolvedor Web, de uma cidadezinha no interior do RN.')
  })

  it('calcula o tempo de carreira no Sobre mim', () => {
    render(<App now={NOW} />)
    expect(screen.getByText(/há mais de 5 anos/)).toBeInTheDocument()
  })

  it('tem as seções do menu e o rodapé com o ano atual', () => {
    render(<App now={NOW} />)
    for (const name of ['Sobre mim', 'Experiência', 'Formação', 'Competências']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
    expect(screen.getByRole('heading', { name: 'Projetos e estudos de caso' })).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toHaveTextContent('© 2026 Higor Nóbrega')
  })

  it('não usa textos desatualizados do site antigo', () => {
    const { container } = render(<App now={NOW} />)
    const text = container.textContent ?? ''
    expect(text).not.toMatch(/Graduando|Be the Hero|Client Testimonials|Copyright 2020/i)
  })

  it('não tem violações de acessibilidade detectáveis pelo axe', async () => {
    const { container } = render(<App now={NOW} />)
    const results = await axe.run(container, {
      // Contraste depende de CSS real; é verificado no navegador (Lighthouse).
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([])
  })
})
