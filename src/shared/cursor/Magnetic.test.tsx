import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Magnetic } from './Magnetic'

const stubFinePointer = (fine: boolean) => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches: query.includes('pointer: fine') && fine,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  )
}

afterEach(() => vi.unstubAllGlobals())

describe('Magnetic', () => {
  it('renders its child untouched on touch devices', () => {
    stubFinePointer(false)
    render(
      <Magnetic>
        <a href="/">Home</a>
      </Magnetic>,
    )

    const link = screen.getByRole('link', { name: 'Home' })
    expect(link.closest('[data-magnetic]')).toBeNull()
  })

  it('wraps its child in a magnetic area for mouse users', () => {
    stubFinePointer(true)
    render(
      <Magnetic>
        <a href="/">Home</a>
      </Magnetic>,
    )

    const link = screen.getByRole('link', { name: 'Home' })
    expect(link.closest('[data-magnetic]')).not.toBeNull()
  })
})
