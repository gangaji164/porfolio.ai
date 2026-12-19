import Section from './Section'
import { skills } from '../data/portfolio'
export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="divide-y divide-line border-y border-line">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr]">
            <dt className="font-display font-bold">{group}</dt>
            <dd className="flex flex-wrap gap-2">{items.map((s) => <span key={s} className="rounded-md border border-line bg-white px-3 py-1 text-sm">{s}</span>)}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
