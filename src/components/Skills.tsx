import { motion } from 'framer-motion'
import { coursework, skills } from '../data/portfolioData'

// Card container staggers its tags in one by one
const tagList = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } } }
const tag = {
  hidden: { opacity: 0, scale: 0.5, y: 10 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 18 } },
}

const allSkills = skills.flatMap((group) => group.skills)

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-accent">02. skills</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Tools I build with</h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-4 h-1 w-20 origin-left rounded-full bg-linear-to-r from-accent to-accent-2"
          />
        </motion.div>

        {/* Scrolling strip of every technology (list is doubled so the loop is seamless) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="marquee mt-10 overflow-hidden py-2"
        >
          <div className="marquee-track">
            {[...allSkills, ...allSkills].map((skill, i) => (
              <span
                key={i}
                className="flex shrink-0 items-center gap-3 pr-8 font-mono text-sm whitespace-nowrap text-muted"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 50, rotateX: 20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="card p-6"
            >
              <h3 className="font-semibold">{group.title}</h3>
              <motion.div
                variants={tagList}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="mt-4 flex flex-wrap gap-2"
              >
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={tag}
                    whileHover={{ scale: 1.12, y: -3 }}
                    className="tag cursor-default transition-colors hover:border-accent hover:text-accent"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10"
        >
          <p className="font-mono text-sm text-muted">Academic coursework</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {coursework.map((c, i) => (
              <motion.span
                key={c}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-full border border-dashed border-line px-3 py-1 text-sm text-muted transition-colors hover:border-accent hover:text-fg"
              >
                {c}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
