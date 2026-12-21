import { useEffect, useState } from 'react'

/**
 * Como o menu fixo aparece conforme a rolagem, igual ao site original:
 * - `top`: sobre o topo do banner, transparente;
 * - `hidden`: no meio do banner, some para não cobrir o texto;
 * - `solid`: depois do banner, com fundo.
 */
export type NavAppearance = 'top' | 'hidden' | 'solid'

export function getNavAppearance(scrollY: number, heroHeight: number): NavAppearance {
  if (scrollY >= heroHeight) return 'solid'
  if (scrollY > heroHeight * 0.2) return 'hidden'
  return 'top'
}

export function useNavAppearance(): NavAppearance {
  const [appearance, setAppearance] = useState<NavAppearance>('top')

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setAppearance(getNavAppearance(window.scrollY, window.innerHeight))
    }
    const onScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame !== 0) window.cancelAnimationFrame(frame)
    }
  }, [])

  return appearance
}
