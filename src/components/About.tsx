import { animate, motion, useInView } from 'framer-motion'
import { Award, BadgeCheck, Gauge, Lightbulb, ShieldCheck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { about } from '../data/portfolioData'

const philosophyIcons = [Lightbulb, ShieldCheck, Gauge]

// Counts up from 0 to a value like "20+" or "8.27" when it scrolls into view
function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const target = parseFloat(value)
  const decimals = value.split('.')[1]?.replace(/\D/g, '').length ?? 0
  const suffix = value.replace(/[\d.]/g, '')
  const [display, setDisplay] = useState((0).toFixed(decimals))

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, target, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    })
    return () => controls.stop()
  }, [inView, target, decimals])

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  )
}

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-accent">01. about me</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Engineering with purpose</h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-4 h-1 w-20 origin-left rounded-full bg-linear-to-r from-accent to-accent-2"
          />
        </motion.div>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4 text-lg leading-relaxed text-muted"
          >
            {about.bio.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
            <div className="flex flex-wrap gap-2 pt-2">
              {about.interests.map((interest, i) => (
                <motion.span
                  key={interest}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.08, type: 'spring' }}
                  whileHover={{ scale: 1.1 }}
                  className="tag"
                >
                  {interest}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 self-start">
            {about.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="card p-6"
              >
                <p className="gradient-text text-4xl font-extrabold">
                  <Counter value={stat.value} />
                </p>
                <p className="mt-1 font-mono text-xs uppercase text-muted">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {about.philosophy.map((p, i) => {
            const Icon = philosophyIcons[i % philosophyIcons.length]
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="group card p-6"
              >
                <div className="mb-4 inline-grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent transition-transform duration-500 group-hover:rotate-[360deg]">
                  <Icon size={20} />
                </div>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.text}</p>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {[
            { title: 'Certifications', icon: BadgeCheck, items: about.certifications },
            { title: 'Honors & Awards', icon: Award, items: about.awards },
          ].map((box, i) => (
            <motion.div
              key={box.title}
              initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card p-6"
            >
              <h3 className="flex items-center gap-2 font-mono text-sm text-accent">
                <box.icon size={18} /> {box.title}
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {box.items.map((text) => (
                  <li key={text} className="flex items-start gap-2">
                    <span className="text-accent">▹</span>
                    {text}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
