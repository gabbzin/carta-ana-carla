import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { egg } from '../content.ts'
import { EggSvg } from './Art.tsx'

type Paw = { id: number; left: string; delay: string; dx: string; rot: string }

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function makePaws(): Paw[] {
  const base = Date.now()
  return Array.from({ length: 10 }, (_, i) => ({
    id: base + i,
    left: `${28 + Math.random() * 44}%`,
    delay: `${Math.random() * 0.5}s`,
    dx: `${Math.random() * 160 - 80}px`,
    rot: `${Math.random() * 240 - 120}deg`,
  }))
}

export function EasterEgg() {
  const [stage, setStage] = useState(0)
  const [shaking, setShaking] = useState(false)
  const [paws, setPaws] = useState<Paw[]>([])
  const [shown, setShown] = useState(false)
  const secretRef = useRef<HTMLDivElement>(null)

  const hatched = stage >= 3

  function onTap() {
    if (hatched) return
    const next = stage + 1
    setStage(next)
    if (next < 3) {
      if (!prefersReducedMotion()) {
        setShaking(false)
        requestAnimationFrame(() => setShaking(true))
      }
      return
    }
    if (!prefersReducedMotion()) {
      setPaws(makePaws())
      window.setTimeout(() => setPaws([]), 3200)
    }
  }

  // quando choca: foca e rola até a mensagem
  useEffect(() => {
    if (!hatched) return
    // dois frames: deixa o elemento aparecer antes de ligar o fade-in
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)))
    const reduce = prefersReducedMotion()
    const t = window.setTimeout(
      () => {
        secretRef.current?.focus({ preventScroll: true })
        secretRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
      },
      reduce ? 0 : 700,
    )
    return () => window.clearTimeout(t)
  }, [hatched])

  return (
    <section className="egg-sec" aria-labelledby="t-ovo">
      <h2 id="t-ovo">{egg.title}</h2>
      <p className="hint" aria-live="polite">
        {egg.hints[stage]}
      </p>

      <button
        type="button"
        className={['egg', shaking ? 'shake' : '', hatched ? 'hatched' : ''].join(' ').trim()}
        data-stage={stage}
        aria-label={hatched ? 'Ovo chocado' : 'Ovo. Toque para quebrar.'}
        aria-disabled={hatched}
        onClick={onTap}
        onAnimationEnd={() => setShaking(false)}
      >
        <EggSvg />
      </button>

      {paws.map((p) => (
        <span
          key={p.id}
          className="feather"
          aria-hidden="true"
          style={
            {
              left: p.left,
              animationDelay: p.delay,
              '--dx': p.dx,
              '--rot': p.rot,
            } as CSSProperties
          }
        >
          🐾
        </span>
      ))}

      <div
        ref={secretRef}
        className={shown ? 'secret show' : 'secret'}
        tabIndex={-1}
        hidden={!hatched}
      >
        <p className="greet">{egg.greet}</p>
        {egg.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <p className="sign">{egg.sign}</p>
      </div>
    </section>
  )
}
