const SPARKLES = [
  { top: '18%', left: '14%', size: 48, color: 'var(--color-lime)' },
  { top: '24%', left: '80%', size: 28, color: 'var(--color-lavender)' },
  { top: '70%', left: '86%', size: 56, color: 'var(--color-lime)' },
  { top: '76%', left: '10%', size: 32, color: 'var(--color-lavender)' },
  { top: '12%', left: '58%', size: 20, color: 'var(--color-lavender)' },
]

/** Lightweight fallback for devices without WebGL or with reduced motion. */
export function StaticSparkles() {
  return (
    <div data-testid="hero-static-sparkles" aria-hidden className="absolute inset-0">
      {SPARKLES.map((sparkle) => (
        <svg
          key={`${sparkle.top}-${sparkle.left}`}
          viewBox="-1 -1 2 2"
          width={sparkle.size}
          height={sparkle.size}
          className="absolute"
          style={{ top: sparkle.top, left: sparkle.left, color: sparkle.color }}
        >
          <path
            d="M0 -1 Q0.12 -0.12 1 0 Q0.12 0.12 0 1 Q-0.12 0.12 -1 0 Q-0.12 -0.12 0 -1Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  )
}
