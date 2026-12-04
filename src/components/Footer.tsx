import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks, personal } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './Icons'

const year = new Date().getFullYear()

export default function Footer() {
  // Show a "back to top" button after scrolling down a screen
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <footer className="border-t border-line py-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 md:flex-row md:justify-between"
      >
        <p className="text-sm text-muted">
          © {year} {personal.name}. Built with React & Tailwind.
        </p>

        <ul className="flex flex-wrap justify-center gap-5 text-sm text-muted">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className="hover:text-accent">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex gap-4 text-muted">
          <motion.a whileHover={{ y: -3 }} href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-accent">
            <GithubIcon size={18} />
          </motion.a>
          <motion.a whileHover={{ y: -3 }} href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-accent">
            <LinkedinIcon size={18} />
          </motion.a>
          <motion.a whileHover={{ y: -3 }} href={`mailto:${personal.email}`} aria-label="Email" className="hover:text-accent">
            <Mail size={18} />
          </motion.a>
        </div>
      </motion.div>

      <AnimatePresence>
        {showTop && (
          <motion.a
            href="#home"
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.9 }}
            className="fixed right-5 bottom-5 z-40 rounded-full bg-linear-to-r from-accent to-accent-2 p-3 text-white shadow-lg shadow-accent/30"
          >
            <ArrowUp size={20} />
          </motion.a>
        )}
      </AnimatePresence>
    </footer>
  )
}
