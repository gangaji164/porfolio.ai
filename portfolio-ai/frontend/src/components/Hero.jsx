import { useState } from 'react'
import { Send } from 'lucide-react'
import { openChat } from './Section'
import { profile } from '../data/portfolio'
export default function Hero() {
  const [q, setQ] = useState('')
  const ask = (e) => { e.preventDefault(); if (q.trim()) { openChat(q.trim()); setQ('') } }
  return (
    <section id="home" className="mx-auto max-w-5xl scroll-mt-20 px-5 pb-12 pt-20">
      <p className="mb-3 text-sm font-semibold text-teal">{profile.headline}</p>
      <h1 className="text-5xl font-extrabold leading-tight sm:text-7xl">{profile.name}</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">{profile.intro}</p>
      <form onSubmit={ask} className="mt-8 flex max-w-xl items-center gap-2 rounded-2xl border-2 border-teal bg-white p-2 shadow-[6px_6px_0_#0F4C5C]">
        <input value={q} onChange={(e) => setQ(e.target.value)} maxLength={500} aria-label="Ask about Ganga"
          placeholder="Ask about my projects, skills, or education" className="flex-1 bg-transparent px-3 py-2 outline-none" />
        <button aria-label="Send question" className="rounded-xl bg-marigold p-3 text-ink"><Send size={18} /></button>
      </form>
      <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
        <a href="#projects" className="rounded-full border border-ink px-5 py-2 hover:bg-ink hover:text-white">Explore projects</a>
        {profile.resume && <a href={profile.resume} download className="rounded-full border border-ink px-5 py-2 hover:bg-ink hover:text-white">Download resume</a>}
        <button onClick={() => openChat()} className="rounded-full bg-teal px-5 py-2 text-white hover:bg-ink">Chat with AI</button>
      </div>
    </section>
  )
}
