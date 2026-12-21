import { getNavAppearance } from './useNavAppearance'

describe('getNavAppearance', () => {
  it('fica transparente no topo do banner', () => {
    expect(getNavAppearance(0, 800)).toBe('top')
    expect(getNavAppearance(160, 800)).toBe('top')
  })

  it('some no meio do banner', () => {
    expect(getNavAppearance(161, 800)).toBe('hidden')
    expect(getNavAppearance(799, 800)).toBe('hidden')
  })

  it('ganha fundo depois do banner', () => {
    expect(getNavAppearance(800, 800)).toBe('solid')
  })
})
