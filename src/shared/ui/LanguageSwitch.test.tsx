import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import i18n from '../i18n'
import { LanguageSwitch } from './LanguageSwitch'

describe('LanguageSwitch', () => {
  it('marks the active language as pressed', () => {
    render(<LanguageSwitch />)

    expect(screen.getByRole('button', { name: 'ES' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('switches the app language to English', async () => {
    render(<LanguageSwitch />)

    await userEvent.click(screen.getByRole('button', { name: 'EN' }))

    expect(i18n.resolvedLanguage).toBe('en')
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('updates the document lang attribute for accessibility', async () => {
    render(<LanguageSwitch />)

    await userEvent.click(screen.getByRole('button', { name: 'EN' }))

    expect(document.documentElement.lang).toBe('en')
  })
})
