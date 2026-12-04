import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { personal } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './Icons'

// Parent fades children in one after another
const container = { hidden: {}, show: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } } }
const item = { hidden: { opacity: 0, y: 25 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }

// Tech chips that float around the avatar
const chips = [
  { label: 'React', className: 'top-2 -left-6', duration: 4 },
  { label: 'Node.js', className: 'top-10 -right-10', duration: 5 },
  { label: 'C++', className: 'bottom-16 -left-12', duration: 4.5 },
  { label: 'Python', className: 'bottom-2 right-0', duration: 5.5 },
  { label: 'SQL', className: 'top-1/2 -right-16', duration: 6 },
]

export default function Hero() {
  // Rotate through the roles every 2.5 seconds
  const [roleIndex, setRoleIndex] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setRoleIndex((i) => (i + 1) % personal.roles.length), 2500)
    return () => clearInterval(timer)
  }, [])

  const words = ["Hi,", "I'm", ...personal.name.split(' ')]

  // As you scroll past the hero, its content drifts down, shrinks slightly and fades out
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.92])

  return (
    <section ref={sectionRef} id="home" className="relative flex min-h-screen items-center pt-20">
      <motion.div
        style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
        className="mx-auto grid w-full max-w-6xl items-center gap-16 px-5 lg:grid-cols-[1.4fr_1fr]"
      >
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 font-mono text-xs text-muted"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Open to new opportunities
          </motion.span>

          {/* Each word slides up from behind a mask */}
          <h1 className="mt-6 text-5xl font-extrabold tracking-tight sm:text-7xl">
            {words.map((word, i) => (
              <span key={i} className="mr-3 inline-block overflow-hidden pb-2 align-bottom sm:mr-4">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className={`inline-block ${i >= 2 ? 'gradient-text' : ''}`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Role switches with a slide up / out */}
          <motion.div variants={item} className="mt-2 h-8 overflow-hidden font-mono text-lg text-accent sm:text-2xl">
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="inline-block"
              >
                &gt; {personal.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p variants={item} className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {personal.summary}
          </motion.p>

          <motion.p variants={item} className="mt-3 flex items-center gap-1.5 text-sm text-muted">
            <MapPin size={15} /> {personal.location}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 rounded-xl bg-linear-to-r from-accent to-accent-2 px-6 py-3 font-semibold text-white shadow-lg shadow-accent/25"
            >
              View Projects <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              href={personal.resume}
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 rounded-xl border border-line bg-card px-6 py-3 font-semibold hover:border-accent"
            >
              <Download size={18} className="transition-transform group-hover:translate-y-0.5" /> Download Resume
            </motion.a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex gap-3">
            <SocialButton href={personal.github} label="GitHub">
              <GithubIcon />
            </SocialButton>
            <SocialButton href={personal.linkedin} label="LinkedIn">
              <LinkedinIcon />
            </SocialButton>
            <SocialButton href={`mailto:${personal.email}`} label="Email">
              <Mail size={20} />
            </SocialButton>
          </motion.div>
        </motion.div>

        {/* Animated avatar (desktop only) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.6, type: 'spring' }}
          className="relative mx-auto hidden h-72 w-72 lg:block"
        >
          {/* Spinning gradient ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full"
            style={{ background: 'conic-gradient(from 0deg, var(--accent), transparent 40%, var(--accent-2), transparent 80%, var(--accent))' }}
          />
          <div className="absolute inset-1 grid place-items-center rounded-full bg-bg">
            <span className="gradient-text font-mono text-7xl font-bold">{personal.initials}</span>
          </div>

          {chips.map((chip, i) => (
            <motion.span
              key={chip.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
              transition={{
                opacity: { delay: 1 + i * 0.15 },
                scale: { delay: 1 + i * 0.15, type: 'spring' },
                y: { duration: chip.duration, repeat: Infinity, ease: 'easeInOut' },
              }}
              className={`card absolute px-3 py-1.5 font-mono text-xs text-accent ${chip.className}`}
            >
              {chip.label}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 2 }, y: { duration: 1.8, repeat: Infinity } }}
        className="absolute bottom-8 left-1/2 -ml-3 hidden text-muted hover:text-accent md:block"
      >
        <ArrowDown size={24} />
      </motion.a>
    </section>
  )
}

function SocialButton({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ y: -4, rotate: 6 }}
      whileTap={{ scale: 0.9 }}
      className="rounded-xl border border-line bg-card p-3 text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {children}
    </motion.a>
  )
}
