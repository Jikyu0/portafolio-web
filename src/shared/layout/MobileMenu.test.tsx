import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { MobileMenu } from './MobileMenu'

const renderMenu = () =>
  render(
    <MemoryRouter>
      <MobileMenu />
    </MemoryRouter>,
  )

describe('MobileMenu', () => {
  it('starts closed', () => {
    renderMenu()

    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: 'Proyectos' })).not.toBeInTheDocument()
  })

  it('opens to show the site links', async () => {
    renderMenu()

    await userEvent.click(screen.getByRole('button', { name: 'Abrir menú' }))

    expect(screen.getByRole('button', { name: 'Cerrar menú' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: 'Proyectos' })).toHaveAttribute('href', '/#work')
    expect(screen.getByRole('link', { name: 'Contacto' })).toHaveAttribute('href', '/#contact')
  })

  it('closes after choosing a link', async () => {
    renderMenu()

    await userEvent.click(screen.getByRole('button', { name: 'Abrir menú' }))
    await userEvent.click(screen.getByRole('link', { name: 'Proyectos' }))

    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes with the Escape key', async () => {
    renderMenu()

    await userEvent.click(screen.getByRole('button', { name: 'Abrir menú' }))
    await userEvent.keyboard('{Escape}')

    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveAttribute('aria-expanded', 'false')
  })
})
