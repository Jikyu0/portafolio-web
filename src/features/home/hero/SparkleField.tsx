import { Float, PerformanceMonitor } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ExtrudeGeometry, MathUtils, Shape, type Group } from 'three'
import { useAdaptiveQuality } from './useAdaptiveQuality'

const COLORS = ['#a78bea', '#c8d63b', '#d9ccf7', '#a78bea', '#c8d63b']
const STAR_COUNT = 26

/** Four-point sparkle with curved edges, matching the ✦ from the brand identity. */
function createSparkleGeometry() {
  const curve = 0.12
  const shape = new Shape()
  shape.moveTo(0, 1)
  shape.quadraticCurveTo(curve, curve, 1, 0)
  shape.quadraticCurveTo(curve, -curve, 0, -1)
  shape.quadraticCurveTo(-curve, -curve, -1, 0)
  shape.quadraticCurveTo(-curve, curve, 0, 1)

  const geometry = new ExtrudeGeometry(shape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.04,
    bevelSegments: 4,
    curveSegments: 24,
  })
  geometry.center()
  return geometry
}

/** Deterministic pseudo-random numbers so the layout is stable between renders. */
function seeded(seed: number) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

function createStars() {
  const random = seeded(7)
  return Array.from({ length: STAR_COUNT }, (_, i) => {
    const x = (random() - 0.5) * 18
    const y = (random() - 0.5) * 10
    // Keep the center clearer so the name stays readable.
    const z = Math.abs(x) < 4 && Math.abs(y) < 2 ? -4 - random() * 3 : (random() - 0.5) * 6
    return {
      id: i,
      position: [x, y, z] as [number, number, number],
      scale: 0.15 + random() * 0.45,
      rotation: random() * Math.PI,
      color: COLORS[i % COLORS.length],
      speed: 0.8 + random() * 1.4,
    }
  })
}

function Sparkles() {
  const group = useRef<Group>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const geometry = useMemo(() => createSparkleGeometry(), [])
  const stars = useMemo(() => createStars(), [])

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      geometry.dispose()
    }
  }, [geometry])

  useFrame((_, delta) => {
    if (!group.current) return
    const ease = 1 - Math.exp(-delta * 3)
    group.current.rotation.y = MathUtils.lerp(group.current.rotation.y, pointer.current.x * 0.25, ease)
    group.current.rotation.x = MathUtils.lerp(group.current.rotation.x, pointer.current.y * 0.15, ease)
  })

  return (
    <group ref={group}>
      {stars.map((star) => (
        <Float key={star.id} speed={star.speed} rotationIntensity={0.8} floatIntensity={1.2}>
          <mesh
            geometry={geometry}
            position={star.position}
            rotation={[0, 0, star.rotation]}
            scale={star.scale}
          >
            <meshStandardMaterial
              color={star.color}
              emissive={star.color}
              emissiveIntensity={0.35}
              metalness={0.1}
              roughness={0.3}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

interface SparkleFieldProps {
  /** Called when the device cannot keep a smooth frame rate even at low resolution. */
  onLowPerformance: () => void
}

export default function SparkleField({ onLowPerformance }: SparkleFieldProps) {
  const wrapper = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(true)
  const { dpr, onDecline } = useAdaptiveQuality(onLowPerformance)

  // Stop rendering while the hero is off screen or the tab is in the background.
  useEffect(() => {
    const element = wrapper.current
    if (!element) return
    let isOnScreen = true
    const update = () => setIsVisible(isOnScreen && document.visibilityState === 'visible')
    const observer = new IntersectionObserver(([entry]) => {
      isOnScreen = entry.isIntersecting
      update()
    })
    observer.observe(element)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  return (
    <div ref={wrapper} className="h-full w-full">
      <Canvas
        dpr={dpr}
        frameloop={isVisible ? 'always' : 'never'}
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{ alpha: true, antialias: dpr > 1, powerPreference: 'high-performance' }}
        aria-hidden
      >
        {/*
          Mounted only while rendering: a paused frameloop looks like a frame-rate drop,
          so the monitor starts a fresh measurement every time the scene resumes.
        */}
        {isVisible && <PerformanceMonitor onDecline={onDecline} />}
        <ambientLight intensity={1.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.6} />
        <pointLight position={[-6, -3, 4]} intensity={20} color="#ffffff" />
        <Sparkles />
      </Canvas>
    </div>
  )
}
