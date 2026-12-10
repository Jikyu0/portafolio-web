export type Vec3 = [number, number, number]

/** Must match the hero canvas camera: position [0, 0, CAMERA_Z], vertical fov CAMERA_FOV. */
const CAMERA_Z = 10
const CAMERA_FOV = 45
/** Reference aspect used to decide what is "behind the text" (a wide desktop hero). */
const REFERENCE_ASPECT = 16 / 9

/**
 * Screen area covered by the hero copy (eyebrow, name, roles, description), in
 * normalized screen coordinates where the visible frame spans -1..1 on each axis.
 * Slightly larger than the copy itself, so star tips and the floating motion stay clear.
 */
const TEXT_AREA = { x: 0.5, y: 0.55 }

export interface StarLayout {
  position: Vec3
  scale: number
  rotation: number
  speed: number
}

/** Projects a scene point to normalized screen coordinates (-1..1), like the hero camera does. */
export function projectToScreen([x, y, z]: Vec3): { x: number; y: number } {
  const halfHeight = (CAMERA_Z - z) * Math.tan(((CAMERA_FOV / 2) * Math.PI) / 180)
  const halfWidth = halfHeight * REFERENCE_ASPECT
  // `+ 0` normalizes -0 to 0.
  return { x: x / halfWidth + 0, y: y / halfHeight + 0 }
}

/** True when a star at this position would render behind the hero text. */
export function isBehindHeroText(position: Vec3): boolean {
  const screen = projectToScreen(position)
  return Math.abs(screen.x) < TEXT_AREA.x && Math.abs(screen.y) < TEXT_AREA.y
}

/** Deterministic pseudo-random numbers so the layout is stable between renders. */
function seeded(seed: number) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

/**
 * Scatters stars around the hero, never behind the text. Candidates that would land
 * behind the copy are discarded and re-drawn, so the count stays the same.
 */
export function createStarLayout(count: number, seed = 7): StarLayout[] {
  const random = seeded(seed)
  const stars: StarLayout[] = []

  while (stars.length < count) {
    const position: Vec3 = [(random() - 0.5) * 18, (random() - 0.5) * 10, (random() - 0.5) * 6]
    const star = {
      position,
      scale: 0.15 + random() * 0.45,
      rotation: random() * Math.PI,
      speed: 0.8 + random() * 1.4,
    }
    if (!isBehindHeroText(position)) stars.push(star)
  }

  return stars
}
