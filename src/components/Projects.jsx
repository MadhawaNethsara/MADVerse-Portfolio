import { Section } from './Section'

const projects = [
  {
    title: 'Bakery POS System',
    description:
      'Full-featured POS for bakery operations including billing, inventory tracking, and daily sales reports — built for busy counters and clear end-of-day numbers.',
    tech: ['React', 'Node.js', 'MongoDB'],
  },
  {
    title: 'Musician Portfolio & EPK',
    description:
      'A sleek artist site with release highlights, embedded audio, tour dates, and a downloadable press kit — designed to grow streams and booking inquiries.',
    tech: ['React', 'Tailwind CSS', 'Vite'],
  },
  {
    title: 'BookMyPlay Sports Booking Platform',
    description:
      'Web platform for booking sports arenas with user authentication, role-aware views, and dynamic listings that stay fresh as availability changes.',
    tech: ['React', 'Node.js', 'MongoDB'],
  },
  {
    title: 'Small Business CRM Dashboard',
    description:
      'A focused CRM for tracking leads, pipeline stages, tasks, and client touchpoints — tailored to real sales workflows without enterprise bloat.',
    tech: ['React', 'Node.js', 'MongoDB'],
  },
]

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Portfolio"
      title="Selected projects"
      subtitle="Highlights from our work across operations software, booking platforms, and creative industry sites."
      className="py-20 sm:py-28"
    >
      <ul className="grid gap-6 lg:grid-cols-2">
        {projects.map((p) => (
          <li
            key={p.title}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface-elevated/40 p-6 shadow-xl shadow-black/20 backdrop-blur-md transition duration-500 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_20px_60px_-15px_rgba(124,58,237,0.35)] sm:p-8"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-brand/20 blur-3xl transition duration-500 group-hover:bg-brand/30" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-36 w-36 rounded-full bg-accent/15 blur-3xl transition duration-500 group-hover:bg-accent/25" />

            <h3 className="relative font-display text-xl font-bold text-white sm:text-2xl">{p.title}</h3>
            <p className="relative mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">{p.description}</p>
            <ul className="relative mt-5 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300 transition group-hover:border-brand/25 group-hover:text-white"
                >
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}
