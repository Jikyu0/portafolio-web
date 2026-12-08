import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { projects } from '../../projects/projects'
import { WorkGrid } from './WorkGrid'

describe('WorkGrid', () => {
  it('renders the section heading with the "work" anchor', () => {
    render(<WorkGrid />, { wrapper: MemoryRouter })

    const section = screen.getByRole('region', { name: 'Proyectos seleccionados' })
    expect(section).toHaveAttribute('id', 'work')
  })

  it('links every project to its case study', () => {
    render(<WorkGrid />, { wrapper: MemoryRouter })

    const section = screen.getByRole('region', { name: 'Proyectos seleccionados' })
    const links = within(section).getAllByRole('link')
    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      projects.map((project) => `/work/${project.slug}`),
    )
  })
})
