import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Hero } from './Hero'

const mockMatchMedia = (reducedMotion: boolean) => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches: query.includes('prefers-reduced-motion') ? reducedMotion : false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  )
}

describe('Hero', () => {
  it('shows the name as the main heading and the three roles', () => {
    mockMatchMedia(false)
    render(<Hero />)

    expect(screen.getByRole('heading', { level: 1, name: 'Juliana Mejia' })).toBeInTheDocument()
    expect(screen.getByText('UX/UI')).toBeInTheDocument()
    expect(screen.getByText('Frontend')).toBeInTheDocument()
    expect(screen.getByText('Branding')).toBeInTheDocument()
  })

  it('keeps each word of the name together so it never breaks mid-word', () => {
    mockMatchMedia(false)
    render(<Hero />)

    const words = screen.getByRole('heading', { level: 1 }).querySelectorAll('[data-hero-word]')
    expect([...words].map((word) => word.textContent)).toEqual(['Juliana', 'Mejia'])
    words.forEach((word) => expect(word).toHaveClass('whitespace-nowrap'))
  })

  it('falls back to static sparkles when WebGL is not available', () => {
    mockMatchMedia(false)
    render(<Hero />)

    expect(screen.getByTestId('hero-static-sparkles')).toBeInTheDocument()
  })

  it('falls back to static sparkles when the user prefers reduced motion', () => {
    mockMatchMedia(true)
    render(<Hero />)

    expect(screen.getByTestId('hero-static-sparkles')).toBeInTheDocument()
  })
})
