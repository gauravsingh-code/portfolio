import { motion, useScroll } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'
import { useRef } from 'react'
import { education, experience } from '../data/portfolioData'

export default function Experience() {
  // The glowing timeline line grows as you scroll through the jobs
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 75%', 'end 60%'] })

  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-accent">03. experience</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Where I've worked</h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-4 h-1 w-20 origin-left rounded-full bg-linear-to-r from-accent to-accent-2"
          />
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative mt-12 pl-10 sm:ml-4">
          <div className="absolute top-0 bottom-0 left-0 w-px bg-line" />
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute top-0 bottom-0 left-0 w-px origin-top bg-linear-to-b from-accent to-accent-2 shadow-[0_0_8px_var(--accent)]"
          />

          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="relative mb-8 last:mb-0"
            >
              {/* Timeline dot pops in */}
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
                className="absolute top-6 -left-[54px] grid h-7 w-7 place-items-center rounded-full border border-accent/50 bg-bg text-accent"
              >
                {i === 0 && <span className="absolute inset-0 animate-ping rounded-full border border-accent/60" />}
                <Briefcase size={13} />
              </motion.span>

              <motion.div whileHover={{ y: -5 }} className="card p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold">{job.role}</h3>
                    <p className="text-accent">{job.company}</p>
                  </div>
                  <span className="tag">{job.period}</span>
                </div>
                <ul className="mt-4 space-y-2">
                  {job.points.map((point, j) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + j * 0.1 }}
                      className="flex gap-3 text-sm leading-relaxed text-muted sm:text-base"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {point}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex items-center gap-2 text-xl font-bold"
        >
          <GraduationCap className="text-accent" /> Education
        </motion.h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {education.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -5 }}
              className="card p-6"
            >
              <span className="tag">{edu.period}</span>
              <h4 className="mt-3 font-semibold">{edu.school}</h4>
              <p className="text-sm text-muted">{edu.degree}</p>
              <p className="mt-2 font-mono text-sm text-accent">{edu.score}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
