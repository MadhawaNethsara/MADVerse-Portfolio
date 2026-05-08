import { useState } from 'react'
import { Section } from './Section'

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Work with MADVerse"
      subtitle="Tell us about your product, timeline, and goals — this form is frontend-only for the demo."
      className="pb-24 pt-20 sm:pb-32 sm:pt-28"
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="rounded-2xl border border-white/10 bg-surface-elevated/50 p-8 backdrop-blur-md sm:p-10">
          <h3 className="font-display text-lg font-semibold text-white">Direct links</h3>
          <ul className="mt-6 space-y-4 text-sm">
            <li>
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">Email</span>
              <a
                href="mailto:madhawa.nethsara24@gmail.com"
                className="mt-1 inline-block font-medium text-brand transition hover:text-accent"
              >
                madhawa.nethsara24@gmail.com
              </a>
            </li>
            <li>
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/madhawa-nethsara-470b312a2"
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block font-medium text-brand transition hover:text-accent"
              >
                linkedin.com/in/madhawa-nethsara-470b312a2
              </a>
            </li>
            <li>
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">GitHub</span>
              <a
                href="https://github.com/MadhawaNethsara"
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block font-medium text-brand transition hover:text-accent"
              >
                github.com/MadhawaNethsara
              </a>
            </li>
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-surface-elevated/50 p-8 backdrop-blur-md sm:p-10"
        >
          <div className="grid gap-5">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Name</span>
              <input
                required
                name="name"
                type="text"
                autoComplete="name"
                className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none ring-brand/0 transition placeholder:text-zinc-600 focus:border-brand/40 focus:ring-2 focus:ring-brand/30"
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Email</span>
              <input
                required
                name="email"
                type="email"
                autoComplete="email"
                className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none ring-brand/0 transition placeholder:text-zinc-600 focus:border-brand/40 focus:ring-2 focus:ring-brand/30"
                placeholder="you@company.com"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Message</span>
              <textarea
                required
                name="message"
                rows={4}
                className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none ring-brand/0 transition placeholder:text-zinc-600 focus:border-brand/40 focus:ring-2 focus:ring-brand/30"
                placeholder="Project scope, deadlines, links…"
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-xl bg-gradient-to-r from-brand to-violet-500 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition hover:brightness-110 sm:w-auto sm:px-10"
          >
            Send message
          </button>

          {sent && (
            <p className="mt-4 text-sm text-accent" role="status">
              Thanks — in this static demo the form does not post anywhere. Wire it to your email service or API when you
              deploy.
            </p>
          )}
        </form>
      </div>
    </Section>
  )
}
