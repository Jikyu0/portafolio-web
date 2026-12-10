import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { getNextProject, getProjectBySlug, projects } from './projects'

const publicDir = join(process.cwd(), 'public')
const imagePaths = (slug: string) => {
  const project = getProjectBySlug(slug)!
  return [project.cover, ...project.gallery.map((image) => image.src), ...(project.phones ?? [])].filter(
    Boolean,
  ) as string[]
}

describe('projects catalog', () => {
  it('includes the eight portfolio projects', () => {
    expect(projects.map((p) => p.slug)).toEqual([
      'menart',
      'raizar',
      'voyako',
      'secub',
      'nova',
      'dgtaliza',
      'cinthia-valenzuela',
      'goodheart',
    ])
  })

  it('has unique slugs', () => {
    const slugs = projects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('provides a summary in both languages for every project', () => {
    for (const project of projects) {
      expect(project.summary.es.trim(), project.slug).not.toBe('')
      expect(project.summary.en.trim(), project.slug).not.toBe('')
    }
  })

  it('finds a project by slug', () => {
    expect(getProjectBySlug('voyako')?.name).toBe('Voyako')
  })

  it('links Goodheart to its GitHub repository and GitHub Pages demo', () => {
    const goodheart = getProjectBySlug('goodheart')
    expect(goodheart?.repoUrl).toBe('https://github.com/Jikyu0/Good-heart')
    expect(goodheart?.liveUrl).toBe('https://jikyu0.github.io/Good-heart/')
  })

  it('links NOVA to its GitHub repository and GitHub Pages demo', () => {
    const nova = getProjectBySlug('nova')
    expect(nova?.repoUrl).toBe('https://github.com/Jikyu0/NOVA-Home-OS-Dashboard')
    expect(nova?.liveUrl).toBe('https://jikyu0.github.io/NOVA-Home-OS-Dashboard/')
  })

  it('only uses https links', () => {
    for (const { liveUrl, repoUrl } of projects) {
      for (const url of [liveUrl, repoUrl].filter(Boolean)) {
        expect(url).toMatch(/^https:\/\//)
      }
    }
  })

  it('has a cover image for every project', () => {
    const withoutCover = projects.filter((p) => !p.cover).map((p) => p.slug)
    expect(withoutCover).toEqual([])
  })

  it('links SECUB to its live platform', () => {
    expect(getProjectBySlug('secub')?.liveUrl).toBe('https://secub.apps-mind.com/')
  })

  it('points every image to an existing file in /public', () => {
    for (const { slug } of projects) {
      for (const src of imagePaths(slug)) {
        expect(existsSync(join(publicDir, src)), src).toBe(true)
      }
    }
  })

  it('describes every gallery image in both languages', () => {
    for (const project of projects) {
      for (const image of project.gallery) {
        expect(image.alt.es.trim(), image.src).not.toBe('')
        expect(image.alt.en.trim(), image.src).not.toBe('')
      }
    }
  })

  it('assigns every gallery image to a known chapter', () => {
    const sections = ['brand', 'research', 'process', 'design', 'showcase']
    for (const project of projects) {
      for (const image of project.gallery) {
        expect(sections, image.src).toContain(image.section)
      }
    }
  })

  it('points to the next project and wraps around at the end', () => {
    expect(getNextProject('menart').slug).toBe('raizar')
    expect(getNextProject('goodheart').slug).toBe('menart')
  })

  it('lists the Goodheart stack used in its repository', () => {
    expect(getProjectBySlug('goodheart')?.tools).toEqual([
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Zustand',
      'Motion',
      'i18next',
      'Vitest',
    ])
  })

  it('shows the current Menart app screens in the phone strip, plus the admin panel', () => {
    const menart = getProjectBySlug('menart')!

    expect(menart.phones).toHaveLength(5)
    expect(menart.gallery.map((image) => image.src.split('/').pop())).toEqual([
      'branding.webp',
      'admin-menu-style.webp',
      'landing.webp',
    ])
  })

  describe('SECUB', () => {
    const secub = () => getProjectBySlug('secub')!

    it('credits the branding as individual work and the design as a team effort', () => {
      expect(secub().role.es).toMatch(/branding propio/i)
      expect(secub().role.en).toMatch(/branding by me/i)
      expect(secub().role.es).toMatch(/en equipo/i)
      expect(secub().role.es).toMatch(/frontend/i)
      expect(secub().summary.es).toMatch(/frontend/i)
      expect(secub().role.en).toMatch(/team/i)
      expect(secub().summary.es).toMatch(/en equipo/i)
      expect(secub().summary.en).toMatch(/team/i)
    })

    it('lists the design tools and the frontend stack from its repository', () => {
      expect(secub().tools).toEqual([
        'Figma',
        'Affinity',
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Material UI',
        'Motion',
        'Vitest',
      ])
    })

    it('leads with the live product and leaves the wireframes for last', () => {
      const sections = secub().gallery.map((image) => image.section)

      // A desktop-first platform: no mobile screens.
      expect(secub().phones).toBeUndefined()
      for (const removed of ['iconography', 'typography', 'text-fields', 'buttons']) {
        expect(secub().gallery.some((image) => image.src.includes(removed))).toBe(false)
      }
      expect(secub().gallery.find((image) => image.section === 'design')?.src).toBe(
        '/projects/secub/landing-full.webp',
      )
      expect(sections.at(-1)).toBe('process')
      const wireframes = secub().gallery.filter((image) => image.src.includes('wireframe'))
      expect(wireframes.every((image) => image.kind === 'screen')).toBe(true)
      expect(wireframes.some((image) => image.src.includes('wireframe-home'))).toBe(false)
      expect(secub().gallery.filter((image) => image.kind === 'screen').length).toBeGreaterThanOrEqual(6)
      expect(sections.indexOf('process')).toBeGreaterThan(sections.lastIndexOf('design'))
    })
  })

  describe('NOVA', () => {
    const nova = () => getProjectBySlug('nova')!

    it('presents the simulated home as an installable tablet app', () => {
      expect(nova().summary.es).toMatch(/PWA/)
      expect(nova().summary.en).toMatch(/PWA/)
      expect(nova().tools).toEqual(
        expect.arrayContaining(['React', 'TypeScript', 'Zustand', 'Vitest', 'PWA']),
      )
    })

    it('shows the dashboard first and then its apps side by side', () => {
      const [first, ...rest] = nova().gallery

      expect(first.src).toBe('/projects/nova/home.webp')
      expect(rest.filter((image) => image.kind === 'screen')).toHaveLength(6)
    })
  })

  it('shows the rebuilt Goodheart store flow, from home to order confirmation', () => {
    const goodheart = getProjectBySlug('goodheart')!

    expect(goodheart.summary.es).toMatch(/IA/)
    expect(goodheart.gallery.map((image) => image.src.split('/').pop())).toEqual([
      'store-home.webp',
      'store-shop.webp',
      'store-product.webp',
      'store-bag.webp',
      'store-checkout.webp',
      'store-confirmation.webp',
    ])
  })

  it('returns undefined for an unknown slug', () => {
    expect(getProjectBySlug('does-not-exist')).toBeUndefined()
  })
})
