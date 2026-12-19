import Section from './Section'
import { profile } from '../data/portfolio'
export default function About() {
  return (
    <Section id="about" title="About">
      <p className="max-w-2xl leading-relaxed">{profile.about}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {profile.interests.map((i) => <li key={i} className="rounded-full bg-teal-soft px-4 py-1.5 text-sm font-medium text-teal">{i}</li>)}
      </ul>
    </Section>
  )
}
