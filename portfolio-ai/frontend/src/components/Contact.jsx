import { Mail, Github, Linkedin } from 'lucide-react'
import Section from './Section'
import { profile } from '../data/portfolio'
export default function Contact() {
  const items = [
    [profile.email && `mailto:${profile.email}`, Mail, 'Email'],
    [profile.github, Github, 'GitHub'], [profile.linkedin, Linkedin, 'LinkedIn']
  ].filter(([href]) => href)
  return (
    <Section id="contact" title="Contact">
      {items.length === 0 ? <p className="text-ink/60">Add your email, GitHub, and LinkedIn in src/data/portfolio.js.</p> : (
        <div className="flex flex-wrap gap-4">
          {items.map(([href, Icon, label]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-ink px-5 py-2 text-sm font-semibold hover:bg-ink hover:text-white"><Icon size={16} /> {label}</a>
          ))}
        </div>
      )}
    </Section>
  )
}
