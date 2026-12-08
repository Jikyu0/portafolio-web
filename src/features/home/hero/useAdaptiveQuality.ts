import { useCallback, useState } from 'react'

const HIGH_DPR = 1.5
const LOW_DPR = 1

/**
 * Degrades the 3D scene in steps: a frame-rate drop first lowers the resolution,
 * and only a second drop at low resolution hands over to the static fallback.
 */
export function useAdaptiveQuality(onLowPerformance: () => void) {
  const [dpr, setDpr] = useState(HIGH_DPR)

  const onDecline = useCallback(() => {
    if (dpr > LOW_DPR) setDpr(LOW_DPR)
    else onLowPerformance()
  }, [dpr, onLowPerformance])

  return { dpr, onDecline }
}
