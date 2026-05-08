import { Section } from './Section'

const skills = [
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'JavaScript',
  'Tailwind CSS',
  'REST APIs',
  'Git/GitHub',
]

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Stack"
      title="Skills & tools"
      subtitle="Technologies our team uses to design, build, and ship production-grade web software."
      className="py-20 sm:py-28"
    >
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-white/10 bg-gradient-to-br from-white/10 to-transparent px-5 py-2.5 text-sm font-medium text-zinc-100 shadow-inner shadow-black/20 transition hover:border-brand/40 hover:from-brand/20 hover:text-white"
          >
            {skill}
          </span>
        ))}
      </div>
    </Section>
  )
}
