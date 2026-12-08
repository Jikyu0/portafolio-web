import { render, screen, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import i18n from '../../shared/i18n'
import { ProjectPage } from './ProjectPage'

const renderProject = (slug: string) => {
  const router = createMemoryRouter([{ path: '/work/:slug', element: <ProjectPage /> }], {
    initialEntries: [`/work/${slug}`],
  })
  return render(<RouterProvider router={router} />)
}

describe('ProjectPage', () => {
  it('shows the project name, its role and the tools used', async () => {
    renderProject('voyako')

    expect(await screen.findByRole('heading', { level: 1, name: 'Voyako' })).toBeInTheDocument()
    expect(screen.getByText('Rediseño UX/UI de app')).toBeInTheDocument()
    expect(screen.getByText('Figma')).toBeInTheDocument()
  })

  it('tells the story in chapters, in order', async () => {
    renderProject('voyako')

    const chapters = await screen.findAllByRole('heading', { level: 2 })
    expect(chapters.map((heading) => heading.textContent)).toEqual([
      'Investigación',
      'Proceso',
      'Diseño',
      'Resultado',
    ])
  })

  it('shows gallery images with localized alt text', async () => {
    renderProject('voyako')

    expect(await screen.findByRole('img', { name: 'User flow de la app' })).toHaveAttribute(
      'src',
      '/projects/voyako/userflow.webp',
    )
  })

  it('switches chapters and alt text to English', async () => {
    await i18n.changeLanguage('en')
    renderProject('voyako')

    expect(await screen.findByRole('heading', { level: 2, name: 'Research' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'App user flow' })).toBeInTheDocument()
  })

  it('shows full-page screenshots inside a browser frame', async () => {
    renderProject('dgtaliza')

    const frame = await screen.findByTestId('browser-frame')
    expect(within(frame).getByRole('img', { name: 'Landing page completa' })).toBeInTheDocument()
  })

  it('renders the phone screens strip when the project has phones', async () => {
    renderProject('raizar')

    const strip = await screen.findByRole('list', { name: 'Pantallas' })
    expect(strip.querySelectorAll('img')).toHaveLength(9)
  })

  it('links to the next project at the end', async () => {
    renderProject('goodheart')

    const next = await screen.findByRole('link', { name: /Siguiente proyecto.*Menart/ })
    expect(next).toHaveAttribute('href', '/work/menart')
  })

  it('shows a not found message for unknown projects', async () => {
    renderProject('nope')

    expect(await screen.findByText('No encontramos ese proyecto.')).toBeInTheDocument()
  })
})
