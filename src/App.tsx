import { MotionConfig, motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { useEffect, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
// import Suggestions from './components/Suggestions'

export default function App() {
  // Dark by default; the choice is remembered in localStorage
  const [dark, setDark] = useState(() => localStorage.getItem('theme') !== 'light')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  // Soft spotlight that follows the mouse
  const mouseX = useMotionValue(-1000)
  const mouseY = useMotionValue(-1000)
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [mouseX, mouseY])
  const spotlight = useMotionTemplate`radial-gradient(450px circle at ${mouseX}px ${mouseY}px, color-mix(in oklab, var(--accent) 9%, transparent), transparent 80%)`

  return (
    // reducedMotion="user" calms animations for visitors who ask their OS for less motion
    <MotionConfig reducedMotion="user">
      {/* Slowly drifting background glows */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{ x: [0, 120, 0], y: [0, 80, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -100, 0], y: [0, 120, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-40 h-[500px] w-[500px] rounded-full bg-accent-2/10 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 80, 0], y: [0, -80, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-accent/5 blur-3xl"
        />
      </div>
      <motion.div className="pointer-events-none fixed inset-0 -z-10 hidden md:block" style={{ background: spotlight }} />

      <Navbar dark={dark} toggleTheme={() => setDark(!dark)} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        {/* Suggestion section is hidden for now. To bring it back: uncomment the line below
            and re-add { id: 'suggestions', label: 'Suggestion' } to navLinks in portfolioData.ts */}
        {/* <Suggestions /> */}
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
