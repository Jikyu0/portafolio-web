import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useIdle } from './useIdle'

afterEach(() => vi.useRealTimers())

describe('useIdle', () => {
  it('starts false and turns true once the browser is idle', () => {
    vi.useFakeTimers()
    const { result } = renderHook(() => useIdle())

    expect(result.current).toBe(false)
    act(() => vi.runAllTimers())
    expect(result.current).toBe(true)
  })
})
