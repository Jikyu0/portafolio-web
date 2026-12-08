import { act, renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useAdaptiveQuality } from './useAdaptiveQuality'

describe('useAdaptiveQuality', () => {
  it('starts at high resolution', () => {
    const { result } = renderHook(() => useAdaptiveQuality(vi.fn()))
    expect(result.current.dpr).toBe(1.5)
  })

  it('lowers the resolution on the first frame-rate drop, without giving up on 3D', () => {
    const onLowPerformance = vi.fn()
    const { result } = renderHook(() => useAdaptiveQuality(onLowPerformance))

    act(() => result.current.onDecline())

    expect(result.current.dpr).toBe(1)
    expect(onLowPerformance).not.toHaveBeenCalled()
  })

  it('gives up on 3D only when it is still slow at low resolution', () => {
    const onLowPerformance = vi.fn()
    const { result } = renderHook(() => useAdaptiveQuality(onLowPerformance))

    act(() => result.current.onDecline())
    act(() => result.current.onDecline())

    expect(onLowPerformance).toHaveBeenCalledOnce()
  })
})
