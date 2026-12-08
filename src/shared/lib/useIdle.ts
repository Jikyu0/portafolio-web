import { useEffect, useState } from 'react'

/**
 * Becomes true once the browser has finished its urgent work (first paint, fonts,
 * hydration). Useful to defer heavy, non-essential downloads such as a 3D scene.
 */
export function useIdle(timeout = 2000): boolean {
  const [isIdle, setIsIdle] = useState(false)

  useEffect(() => {
    const markIdle = () => setIsIdle(true)
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(markIdle, { timeout })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(markIdle, 200)
    return () => clearTimeout(id)
  }, [timeout])

  return isIdle
}
