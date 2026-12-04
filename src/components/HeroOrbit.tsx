import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { personal } from '../data/portfolioData'

// Scene geometry (px). The stage is 26rem (416px) square; everything is centred in it.
const CORE = 240 // avatar circle diameter
const INNER_R = 152 // inner orbit radius (glowing dots)
const OUTER_R = 192 // outer orbit radius (skill chips)

// Skill chips on the outer orbit, spread evenly around the circle
const chips = ['React', 'Node.js', 'FastAPI', 'Python', 'SQL', 'Docker', 'C++', 'RAG']

// Glowing dots on the inner orbit: [angle in degrees, size in px]
const planets: [number, number][] = [
  [20, 8],
  [150, 6],
  [255, 10],
]

// Background stars: [left %, top %, size px, twinkle seconds, delay seconds]
const stars: [number, number, number, number, number][] = [
  [8, 14, 2, 3.2, 0],
  [18, 78, 3, 4.1, 1.2],
  [30, 6, 2, 2.7, 0.6],
  [46, 94, 2, 3.6, 2],
  [62, 4, 3, 4.4, 0.3],
  [78, 12, 2, 3, 1.7],
  [92, 30, 2, 3.8, 0.9],
  [96, 62, 3, 2.9, 2.4],
  [84, 88, 2, 4.2, 0.4],
  [4, 46, 3, 3.4, 1.5],
  [70, 70, 2, 3.1, 2.8],
  [24, 36, 2, 4.6, 0.8],
]

// Places a child on a circle of radius r at the given angle, without rotating the child itself
const onCircle = (angle: number, r: number): CSSProperties => ({
  transform: `rotate(${angle}deg) translateX(${r}px) rotate(${-angle}deg)`,
})

export default function HeroOrbit() {
  const reduceMotion = useReducedMotion()

  // Pointer position across the window, from -0.5 to 0.5, smoothed with a spring
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 16 })
  const sy = useSpring(my, { stiffness: 60, damping: 16 })

  useEffect(() => {
    if (reduceMotion) return
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [mx, my, reduceMotion])

  // The whole scene tilts toward the pointer; layers shift by different amounts for depth
  const rotateY = useTransform(sx, [-0.5, 0.5], [-14, 14])
  const rotateX = useTransform(sy, [-0.5, 0.5], [12, -12])
  const glowX = useTransform(sx, [-0.5, 0.5], [-36, 36])
  const glowY = useTransform(sy, [-0.5, 0.5], [-36, 36])
  const coreX = useTransform(sx, [-0.5, 0.5], [-10, 10])
  const coreY = useTransform(sy, [-0.5, 0.5], [-10, 10])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.6, type: 'spring' }}
      className="relative mx-auto hidden h-[26rem] w-[26rem] lg:block"
      style={{ perspective: 900 }}
    >
      <motion.div style={{ rotateX, rotateY }} className="orbit-stage absolute inset-0">
        {/* Twinkling stars */}
        {stars.map(([left, top, size, dur, delay], i) => (
          <span
            key={i}
            className="twinkle absolute rounded-full bg-accent"
            style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDuration: `${dur}s`, animationDelay: `${delay}s` }}
          />
        ))}

        {/* Breathing glow behind everything */}
        <motion.div style={{ x: glowX, y: glowY }} className="absolute inset-0 grid place-items-center">
          <motion.div
            animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.6, 0.35] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-64 w-64 rounded-full bg-linear-to-br from-accent to-accent-2 blur-3xl"
          />
        </motion.div>

        {/* Outer orbit: dashed ring, travelling comet and skill chips */}
        <div className="absolute inset-0 grid place-items-center">
          <svg width={OUTER_R * 2} height={OUTER_R * 2} className="spin-rev absolute opacity-60" style={{ '--dur': '90s' } as CSSProperties}>
            <circle cx={OUTER_R} cy={OUTER_R} r={OUTER_R - 1} fill="none" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="4 8" />
          </svg>
        </div>
        <div className="orbit-pause spin absolute inset-0" style={{ '--dur': '60s' } as CSSProperties}>
          {/* Comet: a glowing dot riding the outer ring */}
          <div className="absolute top-1/2 left-1/2" style={onCircle(-90, OUTER_R)}>
            <span className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_4px_var(--accent)]" />
          </div>
          {chips.map((label, i) => {
            const angle = (360 / chips.length) * i - 90 + 360 / chips.length / 2
            return (
              <div key={label} className="absolute top-1/2 left-1/2" style={onCircle(angle, OUTER_R)}>
                {/* Counter-rotates at the same speed so the chip stays upright while orbiting */}
                <div className="orbit-pause spin-rev absolute">
                  <motion.span
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + i * 0.1, type: 'spring', stiffness: 260, damping: 14 }}
                    whileHover={{ scale: 1.2 }}
                    className="card absolute -translate-x-1/2 -translate-y-1/2 cursor-default px-3 py-1.5 font-mono text-xs whitespace-nowrap text-accent"
                    // Near-solid background so the orbit lines don't run through the label
                    style={{ background: 'color-mix(in oklab, var(--bg) 88%, var(--accent) 6%)' }}
                  >
                    {label}
                  </motion.span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Inner orbit: dotted ring with glowing planets, turning the other way */}
        <div className="orbit-pause spin-rev absolute inset-0 grid place-items-center" style={{ '--dur': '24s' } as CSSProperties}>
          <svg width={INNER_R * 2} height={INNER_R * 2} className="absolute">
            <circle cx={INNER_R} cy={INNER_R} r={INNER_R - 1} fill="none" stroke="var(--accent-2)" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="1 10" strokeLinecap="round" />
          </svg>
          {planets.map(([angle, size]) => (
            <div key={angle} className="absolute top-1/2 left-1/2" style={onCircle(angle, INNER_R)}>
              <span
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-2 shadow-[0_0_12px_3px_var(--accent-2)]"
                style={{ width: size, height: size }}
              />
            </div>
          ))}
        </div>

        {/* Ripples expanding out of the avatar */}
        <div className="absolute inset-0 grid place-items-center">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute rounded-full border border-accent"
              style={{ width: CORE, height: CORE }}
              animate={{ scale: [1, 1.75], opacity: [0.45, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: i * 1.5, ease: 'easeOut' }}
            />
          ))}
        </div>

        {/* Avatar core */}
        <motion.div style={{ x: coreX, y: coreY }} className="absolute inset-0 grid place-items-center">
          <div className="relative" style={{ width: CORE, height: CORE }}>
            {/* Scanning arc just outside the ring */}
            <div
              className="spin absolute -inset-3 rounded-full border-2 border-transparent border-t-accent border-r-accent/30"
              style={{ '--dur': '3.5s' } as CSSProperties}
            />
            {/* Spinning gradient ring */}
            <div
              className="spin absolute inset-0 rounded-full"
              style={{
                '--dur': '8s',
                background: 'conic-gradient(from 0deg, var(--accent), transparent 40%, var(--accent-2), transparent 80%, var(--accent))',
              } as CSSProperties}
            />
            <div className="absolute inset-1 grid place-items-center overflow-hidden rounded-full bg-bg">
              {/* Faint tick marks inside the disc */}
              <div
                className="spin-rev absolute inset-3 rounded-full border border-dashed border-line"
                style={{ '--dur': '40s' } as CSSProperties}
              />
              <ScrambleText text={personal.initials} className="gradient-text relative font-mono text-7xl font-bold" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

// Text that flickers through random characters before settling: once on load and again on hover
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}[]#$%&*+=?'

function ScrambleText({ text, className }: { text: string; className?: string }) {
  const reduceMotion = useReducedMotion()
  const [display, setDisplay] = useState(text)
  const timer = useRef<ReturnType<typeof setInterval>>(undefined)

  const scramble = useCallback(() => {
    if (reduceMotion) return
    clearInterval(timer.current)
    let frame = 0
    const frames = 14
    timer.current = setInterval(() => {
      frame++
      setDisplay(
        text
          .split('')
          .map((ch, i) => (frame >= frames * ((i + 1) / text.length) ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(''),
      )
      if (frame >= frames) clearInterval(timer.current)
    }, 45)
  }, [text, reduceMotion])

  useEffect(() => {
    const start = setTimeout(scramble, 1100)
    return () => {
      clearTimeout(start)
      clearInterval(timer.current)
    }
  }, [scramble])

  return (
    <span onMouseEnter={scramble} aria-label={text} className={`cursor-default ${className ?? ''}`}>
      {display}
    </span>
  )
}
