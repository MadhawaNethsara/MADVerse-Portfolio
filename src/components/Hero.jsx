import { useReveal } from '../hooks/useReveal'

export function Hero() {
  const [ref, visible] = useReveal()

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-4 pb-24 pt-28 text-center sm:px-6 lg:px-8"
    >
      <div
        className={`mx-auto flex max-w-3xl flex-col items-center transition-all duration-1000 ease-out ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="animate-float">
          <img
            src="/madverse-logo.png"
            alt="MADVerse logo"
            className="mx-auto h-auto w-[min(100%,280px)] max-w-full object-contain drop-shadow-[0_0_48px_rgba(124,58,237,0.35)] sm:w-[320px]"
            width={320}
            height={200}
            fetchPriority="high"
          />
        </div>

        <h1 className="mt-10 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          <span className="bg-gradient-to-r from-brand via-violet-400 to-accent bg-clip-text text-transparent">
            MADVerse
          </span>
        </h1>

        <p className="mt-4 font-display text-lg font-semibold text-zinc-100 sm:text-xl">
          Building Smart Digital Solutions
        </p>

        <p className="mt-3 max-w-xl text-pretty text-sm text-zinc-400 sm:text-base">
          Software & Web Development — we design and build reliable products, internal tools, and polished web
          experiences that drive real-world results for our clients.
        </p>

        <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-12 sm:flex-row sm:items-center">
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-brand to-violet-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:brightness-110 hover:shadow-brand/35"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-brand/40 hover:bg-white/10"
          >
            Contact Us
          </a>
        </div>

        <a
          href="#about"
          className="mt-16 flex flex-col items-center gap-2 text-xs font-medium uppercase tracking-widest text-zinc-500 transition hover:text-brand"
          aria-label="Scroll to about"
        >
          <span>Scroll</span>
          <span className="inline-block h-8 w-px bg-gradient-to-b from-brand to-transparent" />
        </a>
      </div>
    </section>
  )
}
