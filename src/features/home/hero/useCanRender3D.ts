import { useState } from 'react'

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') ?? canvas.getContext('webgl')))
  } catch {
    return false
  }
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Decides once, on mount, whether the 3D hero can run on this device. */
export function useCanRender3D(): boolean {
  const [canRender] = useState(() => !prefersReducedMotion() && supportsWebGL())
  return canRender
}
