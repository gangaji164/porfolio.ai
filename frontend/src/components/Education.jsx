import Section from './Section'
import { education, achievements } from '../data/portfolio'
export default function Education() {
  return (
    <>
      <Section id="education" title="Education">
        {education.map((e) => (
          <div key={e.degree} className="border-l-4 border-marigold pl-4">
            <h3 className="text-lg font-bold">{e.degree}</h3>
            <p>{e.school}{e.period && `, ${e.period}`}</p>
          </div>
        ))}
      </Section>
      <Section id="achievements" title="Achievements">
        {achievements.length === 0
          ? <p className="text-ink/60">Add your achievements and certifications in src/data/portfolio.js.</p>
          : <ul className="space-y-3">{achievements.map((a) => <li key={a.title}><strong>{a.title}</strong>{a.detail && `: ${a.detail}`}</li>)}</ul>}
      </Section>
    </>
  )
}
