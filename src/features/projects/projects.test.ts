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
  it('includes the nine portfolio projects', () => {
    expect(projects.map((p) => p.slug)).toEqual([
      'menart',
      'raizar',
      'voyako',
      'secub',
      'nova',
      'dgtaliza',
      'boxy',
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
    expect(getProjectBySlug('goodheart')?.tools).toEqual(['React', 'TypeScript', 'Vite', 'CSS'])
  })

  it('shows the current Menart app screens and admin panel, not the live restaurant menu', () => {
    const names = getProjectBySlug('menart')!.gallery.map((image) => image.src.split('/').pop())

    expect(names).toEqual([
      'branding.webp',
      'menu-fast-food.webp',
      'menu-starters.webp',
      'product-detail.webp',
      'order-form.webp',
      'order-whatsapp.webp',
      'menu-drinks.webp',
      'admin-menu-style.webp',
      'landing.webp',
    ])
  })

  it('returns undefined for an unknown slug', () => {
    expect(getProjectBySlug('does-not-exist')).toBeUndefined()
  })
})
