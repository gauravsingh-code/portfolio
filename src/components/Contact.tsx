import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { personal } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './Icons'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorText, setErrorText] = useState('')

  const copyEmail = async () => {
    await navigator.clipboard.writeText(personal.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    setStatus('sending')
    setErrorText('')
    try {
      // Handled by api/contact.ts, which sends the email over SMTP on the server.
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, page: window.location.href }),
      })
      const result = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(result.error)
      setStatus('sent')
      form.reset()
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : '')
      setStatus('error')
    }
  }

  const inputClass =
    'w-full rounded-xl border border-line bg-card px-4 py-3 text-fg placeholder:text-muted/60 outline-none transition-colors focus:border-accent'

  return (
    <section id="contact" className="py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-6xl px-5"
      >
        <p className="font-mono text-sm text-accent">05. contact</p>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Let's build something together</h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-4 h-1 w-20 origin-left rounded-full bg-linear-to-r from-accent to-accent-2"
        />
        <p className="mt-4 max-w-2xl text-lg text-muted">
          I'm open to full-time roles, freelance projects and collaborations. Whether you have a question or just
          want to say hi, my inbox is always open.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="card flex items-center justify-between gap-3 p-5">
              <div className="flex min-w-0 items-center gap-3">
                <Mail className="shrink-0 text-accent" />
                <span className="truncate">{personal.email}</span>
              </div>
              <motion.button
                onClick={copyEmail}
                whileTap={{ scale: 0.9 }}
                className="flex shrink-0 items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-sm text-muted hover:text-accent"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'copied' : 'copy'}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className={`flex items-center gap-1.5 ${copied ? 'text-emerald-500' : ''}`}
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    {copied ? 'Copied!' : 'Copy'}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>
            <div className="card flex items-center gap-3 p-5">
              <Phone className="text-accent" />
              <a href={`tel:${personal.phone.replace(/\s/g, '')}`}>{personal.phone}</a>
            </div>
            <div className="card flex items-center gap-3 p-5">
              <MapPin className="text-accent" />
              <span>{personal.location}</span>
            </div>
            <div className="flex gap-3">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="card flex flex-1 items-center justify-center gap-2 p-4 hover:text-accent"
              >
                <GithubIcon /> GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="card flex flex-1 items-center justify-center gap-2 p-4 hover:text-accent"
              >
                <LinkedinIcon /> LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="card space-y-4 p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input name="name" required placeholder="Your name" className={inputClass} />
              <input name="email" type="email" required placeholder="Your email" className={inputClass} />
            </div>
            <textarea name="message" required rows={5} placeholder="Your message" className={inputClass} />
            {/* Honeypot: hidden from people, filled in by spam bots, ignored by the server. */}
            <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              disabled={status === 'sending'}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-accent to-accent-2 px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              <Send size={18} /> {status === 'sending' ? 'Sending...' : 'Send Message'}
            </motion.button>
            {status === 'sent' && (
              <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-emerald-500">
                Thanks! Your message has been sent.
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-red-500">
                {errorText || 'Something went wrong.'} Please email me directly at {personal.email}.
              </motion.p>
            )}
          </motion.form>
        </div>
      </motion.div>
    </section>
  )
}
