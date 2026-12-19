import { Github, ExternalLink } from 'lucide-react'
import Section from './Section'
import { projects } from '../data/portfolio'
export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="flex flex-col overflow-hidden rounded-lg border border-line bg-white">
            {p.image ? <img src={p.image} alt={p.title} className="h-40 w-full object-cover" /> : <div className="h-2 bg-marigold" />}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/80">{p.description}</p>
              {p.tech.length > 0 && <p className="mt-3 text-xs text-teal">{p.tech.join(', ')}</p>}
              <div className="mt-4 flex gap-4 text-sm font-semibold">
                {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-teal"><Github size={15} /> GitHub</a>}
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-teal"><ExternalLink size={15} /> Live demo</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
