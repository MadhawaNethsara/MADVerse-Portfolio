import { useReveal } from '../hooks/useReveal'

export function Section({ id, eyebrow, title, subtitle, children, className = '' }) {
  const [ref, visible] = useReveal()

  return (
    <section
      id={id}
      ref={ref}
      className={`relative scroll-mt-24 px-4 sm:px-6 lg:px-8 ${className}`}
    >
      <div
        className={`mx-auto max-w-6xl transition-all duration-700 ease-out ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
      >
        {(eyebrow || title || subtitle) && (
          <header className="mb-12 text-center sm:mb-16">
            {eyebrow && (
              <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.35em] text-brand">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-zinc-400 sm:text-base">
                {subtitle}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
