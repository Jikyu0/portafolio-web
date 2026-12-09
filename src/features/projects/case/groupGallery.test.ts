import { describe, expect, it } from 'vitest'
import type { ProjectImage } from '../projects'
import { groupGallery } from './groupGallery'

const image = (src: string, section: ProjectImage['section'], kind?: ProjectImage['kind']) =>
  ({ src, section, kind, alt: { es: src, en: src } }) satisfies ProjectImage

describe('groupGallery', () => {
  it('groups consecutive images by section, keeping their order', () => {
    const chapters = groupGallery([
      image('logo', 'brand'),
      image('persona', 'research'),
      image('usability', 'research'),
      image('ui', 'design'),
    ])

    expect(chapters.map((c) => c.section)).toEqual(['brand', 'research', 'design'])
    expect(chapters[1].blocks).toHaveLength(2)
  })

  it('puts consecutive tiles in a single grid block', () => {
    const [chapter] = groupGallery([
      image('a', 'design', 'tile'),
      image('b', 'design', 'tile'),
      image('full', 'design'),
      image('c', 'design', 'tile'),
    ])

    expect(chapter.blocks.map((block) => block.type)).toEqual(['tiles', 'single', 'tiles'])
    expect(chapter.blocks[0]).toMatchObject({ type: 'tiles', images: [{ src: 'a' }, { src: 'b' }] })
  })

  it('keeps different grid sizes in separate blocks', () => {
    const [chapter] = groupGallery([
      image('screen-a', 'design', 'screen'),
      image('screen-b', 'design', 'screen'),
      image('phone-a', 'design', 'tile'),
      image('phone-b', 'design', 'tile'),
    ])

    expect(chapter.blocks).toMatchObject([
      { type: 'tiles', kind: 'screen', images: [{ src: 'screen-a' }, { src: 'screen-b' }] },
      { type: 'tiles', kind: 'tile', images: [{ src: 'phone-a' }, { src: 'phone-b' }] },
    ])
  })

  it('returns no chapters for an empty gallery', () => {
    expect(groupGallery([])).toEqual([])
  })
})
