import { About } from './components/About/About'
import { Footer } from './components/Footer/Footer'
import { Hero } from './components/Hero/Hero'
import { Nav } from './components/Nav/Nav'
import { NAV_SECTION_IDS } from './components/Nav/sections'
import { Principles } from './components/Principles/Principles'
import { Projects } from './components/Projects/Projects'
import { Resume } from './components/Resume/Resume'
import { person } from './data/profile'
import { useActiveSection } from './hooks/useActiveSection'
import { fullYearsBetween } from './lib/career'

interface AppProps {
  /** Data de referência para tempo de carreira e ano do rodapé (fixa nos testes). */
  now: Date
}

export function App({ now }: AppProps) {
  const activeId = useActiveSection(NAV_SECTION_IDS)
  const years = fullYearsBetween(person.careerStart, now)

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Nav activeId={activeId} />
      <Hero />
      <main id="conteudo" tabIndex={-1}>
        <About years={years} />
        <Resume />
        <Projects />
        <Principles />
      </main>
      <Footer year={now.getFullYear()} />
    </>
  )
}
