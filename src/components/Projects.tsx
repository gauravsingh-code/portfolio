import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ExternalLink, FolderGit2 } from 'lucide-react'
import type { MouseEvent } from 'react'
import { personal, projects, type Project } from '../data/portfolioData'
import { GithubIcon } from './Icons'

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-accent">04. projects</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Things I've built</h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-4 h-1 w-20 origin-left rounded-full bg-linear-to-r from-accent to-accent-2"
          />
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 text-center"
        >
          <motion.a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 font-medium transition-colors hover:border-accent hover:text-accent"
          >
            <GithubIcon size={18} /> See more on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

// A project card that tilts in 3D toward the mouse
function ProjectCard({ project, index }: { project: Project; index: number }) {
  // Mouse position inside the card, from -0.5 to 0.5
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 })

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const reset = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 60, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group card shine flex flex-col p-6"
    >
      <div className="flex items-center justify-between">
        <FolderGit2
          className="text-accent transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12"
          size={32}
        />
        <div className="flex gap-3 text-muted">
          {project.github && (
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              whileHover={{ scale: 1.2, rotate: 8 }}
              className="hover:text-accent"
            >
              <GithubIcon />
            </motion.a>
          )}
          {project.live && (
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              whileHover={{ scale: 1.2, rotate: 8 }}
              className="hover:text-accent"
            >
              <ExternalLink size={20} />
            </motion.a>
          )}
        </div>
      </div>

      <h3 className="mt-5 text-lg font-semibold transition-colors group-hover:text-accent">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>

      <ul className="mt-4 space-y-2">
        {project.points.map((point) => (
          <li key={point} className="flex gap-2 text-sm text-muted">
            <span className="text-accent">▹</span>
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        {project.tech.map((t, j) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + index * 0.15 + j * 0.05 }}
            className="tag text-accent"
          >
            {t}
          </motion.span>
        ))}
      </div>
    </motion.article>
  )
}
