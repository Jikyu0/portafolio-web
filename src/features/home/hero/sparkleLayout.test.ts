import { describe, expect, it } from 'vitest'
import { createStarLayout, isBehindHeroText, projectToScreen } from './sparkleLayout'

describe('createStarLayout', () => {
  it('creates the requested number of stars', () => {
    expect(createStarLayout(26)).toHaveLength(26)
  })

  it('is deterministic, so the layout never jumps between renders', () => {
    expect(createStarLayout(26)).toEqual(createStarLayout(26))
  })

  it('keeps every star out of the area behind the name and the hero copy', () => {
    for (const star of createStarLayout(26)) {
      expect(isBehindHeroText(star.position, star.scale), JSON.stringify(star)).toBe(false)
    }
  })
})

describe('isBehindHeroText', () => {
  it('counts a big star whose tips reach the text, even if its centre is outside', () => {
    const justOutside: [number, number, number] = [5.5, 0, 0]
    expect(isBehindHeroText(justOutside, 0.1)).toBe(false)
    expect(isBehindHeroText(justOutside, 0.6)).toBe(true)
  })
})

describe('projectToScreen', () => {
  it('maps the scene centre to the screen centre', () => {
    expect(projectToScreen([0, 0, 0])).toEqual({ x: 0, y: 0 })
  })

  it('pulls distant stars towards the centre (perspective)', () => {
    const near = projectToScreen([3, 0, 0])
    const far = projectToScreen([3, 0, -5])
    expect(Math.abs(far.x)).toBeLessThan(Math.abs(near.x))
  })
})
