import { Section } from './Section'

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="About MADVerse"
      subtitle="A software and web development studio focused on practical systems for businesses and creators."
      className="py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-surface-elevated/60 p-8 shadow-xl shadow-black/20 backdrop-blur-md sm:p-10">
        <p className="text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
          MADVerse brings together engineers with roots in{' '}
          <span className="font-medium text-white">strong self-directed practice and university-level computer science</span>{' '}
          — pairing curiosity with disciplined delivery. We work across the{' '}
          <span className="font-medium text-white">full stack</span>, from responsive frontends to APIs and data layers,
          with an emphasis on clarity, maintainability, and long-term value for clients.
        </p>
        <p className="mt-6 text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
          We specialize in{' '}
          <span className="font-medium text-white">business systems, POS workflows, and automation</span> that cut
          repetitive work and give teams clearer visibility. Every engagement starts from a real operational problem:
          fewer errors, faster day-to-day operations, and software your teams will actually want to use.
        </p>
      </div>
    </Section>
  )
}
