import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Footer } from './Footer'

describe('Footer', () => {
  it('lists every way to get in touch', () => {
    render(<Footer />)

    expect(screen.getByRole('link', { name: /yulianamejia0205@gmail\.com/ })).toHaveAttribute(
      'href',
      'mailto:yulianamejia0205@gmail.com',
    )
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', 'https://github.com/Jikyu0')
    expect(screen.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/juliana-mejia-58a135238/',
    )
    expect(screen.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute(
      'href',
      'https://wa.me/573165704649',
    )
  })

  it('opens external profiles in a new tab safely', () => {
    render(<Footer />)

    for (const name of [/GitHub/, /LinkedIn/, /WhatsApp/]) {
      const link = screen.getByRole('link', { name })
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noreferrer')
    }
  })
})
