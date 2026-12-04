import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, BookOpen, Newspaper } from 'lucide-react'
import { useState } from 'react'
import { suggestions } from '../data/portfolioData'

const filters = ['All', 'Book', 'Blog'] as const
type Filter = (typeof filters)[number]

export default function Suggestions() {
  const [filter, setFilter] = useState<Filter>('All')
  const shown = filter === 'All' ? suggestions : suggestions.filter((s) => s.type === filter)

  return (
    <section id="suggestions" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-accent">05. suggestion</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Books & blogs I recommend</h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-4 h-1 w-20 origin-left rounded-full bg-linear-to-r from-accent to-accent-2"
          />
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Reads that shaped how I think about software, learning and growth.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className="mt-8 inline-flex gap-1 rounded-full border border-line bg-card p-1">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === f ? 'text-fg' : 'text-muted hover:text-fg'
              }`}
            >
              {filter === f && (
                <motion.span
                  layoutId="suggestion-filter"
                  className="absolute inset-0 rounded-full border border-accent/40 bg-accent/10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative">{f === 'All' ? 'All' : `${f}s`}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((item, i) => {
              const Icon = item.type === 'Book' ? BookOpen : Newspaper
              return (
                <motion.a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, delay: i * 0.06 } }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -6 }}
                  className="group card shine flex flex-col p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent transition-transform duration-300 group-hover:-rotate-12">
                      <Icon size={20} />
                    </span>
                    <span className="tag">{item.type}</span>
                  </div>
                  <h3 className="mt-4 font-semibold transition-colors group-hover:text-accent">{item.name}</h3>
                  {item.author && <p className="text-sm text-muted">{item.author}</p>}
                  {item.note && <p className="mt-3 text-sm leading-relaxed text-muted">{item.note}</p>}
                  <span className="mt-auto flex items-center gap-1 pt-5 font-mono text-xs text-accent">
                    {item.type === 'Book' ? 'View book' : 'Read blog'}
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </motion.a>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
