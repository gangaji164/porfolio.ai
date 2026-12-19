import { MessageCircle } from 'lucide-react'
import { openChat } from './Section'
import { profile } from '../data/portfolio'
const links = ['Home', 'About', 'Skills', 'Projects', 'Education', 'Achievements', 'Contact']
export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center gap-4 px-5 py-3">
        {profile.image && <img src={profile.image} alt={profile.name} className="h-9 w-9 rounded-full object-cover" />}
        <a href="#home" className="font-display text-lg font-bold">{profile.name}</a>
        <ul className="ml-auto hidden gap-5 text-sm md:flex">
          {links.map((l) => <li key={l}><a className="hover:text-teal" href={`#${l.toLowerCase()}`}>{l}</a></li>)}
        </ul>
        <button onClick={() => openChat()} className="ml-auto flex items-center gap-2 rounded-full bg-teal px-4 py-2 text-sm font-semibold text-white hover:bg-ink md:ml-0">
          <MessageCircle size={16} /> Chat with AI
        </button>
      </nav>
    </header>
  )
}
