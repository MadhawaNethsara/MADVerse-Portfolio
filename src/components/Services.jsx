import { Section } from './Section'

const services = [
  {
    title: 'Web Application Development',
    description:
      'Fast, accessible SPAs and dashboards with React — performance, SEO-friendly structure, and maintainable architecture.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    ),
  },
  {
    title: 'POS & Business Systems',
    description:
      'Point-of-sale flows, inventory, reporting, and staff workflows tailored to how your business actually operates.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
      />
    ),
  },
  {
    title: 'Custom Software Solutions',
    description:
      'Bespoke tools and integrations when off-the-shelf products do not fit — APIs, admin panels, and internal apps.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
      />
    ),
  },
  {
    title: 'UI/UX Design',
    description:
      'Clean interfaces with strong hierarchy, consistent components, and motion that supports usability — not noise.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
      />
    ),
  },
  {
    title: 'Automation Tools',
    description:
      'Scripts and workflows that connect your stack — fewer manual exports, fewer copy-paste errors, more time saved.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    ),
  },
]

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="What we deliver"
      subtitle="End-to-end delivery from discovery to deployment — systems that stay easy to evolve as your business grows."
      className="py-20 sm:py-28"
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <li
            key={s.title}
            className="group flex flex-col rounded-2xl border border-white/10 bg-surface-elevated/50 p-6 shadow-lg shadow-black/10 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-brand/35 hover:shadow-brand/10"
          >
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand/20 to-accent/10 text-brand ring-1 ring-white/10 transition group-hover:from-brand/30 group-hover:to-accent/20">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                {s.icon}
              </svg>
            </div>
            <h3 className="font-display text-lg font-semibold text-white">{s.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{s.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
