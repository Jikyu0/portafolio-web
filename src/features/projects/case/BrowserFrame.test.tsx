import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { BrowserFrame } from './BrowserFrame'

describe('BrowserFrame', () => {
  it('shows the page screenshot with its alt text', () => {
    render(<BrowserFrame src="/page.webp" alt="Landing page" />)

    expect(screen.getByRole('img', { name: 'Landing page' })).toHaveAttribute('src', '/page.webp')
  })

  it('lets touch users scroll the page inside the frame, since they cannot hover', () => {
    render(<BrowserFrame src="/page.webp" alt="Landing page" />)

    const viewport = screen.getByTestId('browser-frame-viewport')
    expect(viewport).toHaveClass('overflow-y-auto', 'pointer-fine:overflow-hidden')
    expect(viewport).toHaveAttribute('data-lenis-prevent')
  })
})
