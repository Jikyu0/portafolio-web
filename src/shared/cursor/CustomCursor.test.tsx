import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CustomCursor } from './CustomCursor'

const stubPointer = ({ fine, reducedMotion = false }: { fine: boolean; reducedMotion?: boolean }) => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches:
        (query.includes('pointer: fine') && fine) ||
        (query.includes('prefers-reduced-motion') && reducedMotion),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  )
}

afterEach(() => {
  vi.unstubAllGlobals()
  document.documentElement.classList.remove('has-custom-cursor')
})

describe('CustomCursor', () => {
  it('does not render on touch devices', () => {
    stubPointer({ fine: false })
    render(<CustomCursor />)

    expect(screen.queryByTestId('custom-cursor')).not.toBeInTheDocument()
    expect(document.documentElement).not.toHaveClass('has-custom-cursor')
  })

  it('does not render when the user prefers reduced motion', () => {
    stubPointer({ fine: true, reducedMotion: true })
    render(<CustomCursor />)

    expect(screen.queryByTestId('custom-cursor')).not.toBeInTheDocument()
  })

  it('renders and hides the native cursor on mouse devices', () => {
    stubPointer({ fine: true })
    render(<CustomCursor />)

    expect(screen.getByTestId('custom-cursor')).toBeInTheDocument()
    expect(document.documentElement).toHaveClass('has-custom-cursor')
  })

  it('shows the label of the hovered element', () => {
    stubPointer({ fine: true })
    render(
      <>
        <CustomCursor />
        <a href="/work/voyako" data-cursor-label="Ver caso">
          Voyako
        </a>
      </>,
    )

    act(() => {
      fireEvent.pointerOver(screen.getByText('Voyako'))
    })

    expect(screen.getByTestId('custom-cursor')).toHaveTextContent('Ver caso')
    expect(screen.getByTestId('custom-cursor')).toHaveAttribute('data-state', 'label')
  })

  it('grows over links and buttons without a label', () => {
    stubPointer({ fine: true })
    render(
      <>
        <CustomCursor />
        <button type="button">ES</button>
      </>,
    )

    act(() => {
      fireEvent.pointerOver(screen.getByRole('button', { name: 'ES' }))
    })

    expect(screen.getByTestId('custom-cursor')).toHaveAttribute('data-state', 'hover')
  })
})
