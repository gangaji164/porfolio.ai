import { useEffect, useRef, useState } from 'react'
import { MessageCircle, X, Send, Trash2 } from 'lucide-react'
import { sendChat } from '../services/chatApi'
import { profile } from '../data/portfolio'

const WELCOME = { role: 'assistant', content: profile.welcome }

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([WELCOME])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const endRef = useRef(null)
  const sendRef = useRef()

  async function send(text) {
    text = (text || '').trim()
    if (!text || loading) return
    const history = msgs.slice(1).slice(-8).map(({ role, content }) => ({ role, content }))
    setMsgs((m) => [...m, { role: 'user', content: text }])
    setInput(''); setError(''); setLoading(true)
    try {
      const { answer, sources } = await sendChat(text, history)
      setMsgs((m) => [...m, { role: 'assistant', content: answer, sources }])
    } catch {
      setError('The assistant could not be reached. Check your connection and try again. If the server was idle, it may need up to a minute to wake.')
    } finally { setLoading(false) }
  }
  sendRef.current = send

  useEffect(() => {
    const h = (e) => { setOpen(true); if (e.detail) sendRef.current(e.detail) }
    window.addEventListener('open-chat', h)
    return () => window.removeEventListener('open-chat', h)
  }, [])
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, loading, open])

  if (!open) return (
    <button onClick={() => setOpen(true)} aria-label="Open chat"
      className="fixed bottom-5 right-5 z-40 rounded-full bg-teal p-4 text-white shadow-lg hover:bg-ink"><MessageCircle /></button>
  )
  return (
    <div role="dialog" aria-label="Portfolio assistant" className="fixed inset-x-3 bottom-3 z-40 flex h-[34rem] max-h-[85vh] flex-col overflow-hidden rounded-2xl border-2 border-teal bg-white shadow-2xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[24rem]">
      <div className="flex items-center gap-2 bg-teal px-4 py-3 text-white">
        <strong className="font-display flex-1">Portfolio Assistant</strong>
        <button onClick={() => { setMsgs([WELCOME]); setError('') }} aria-label="Clear chat" title="Clear chat"><Trash2 size={17} /></button>
        <button onClick={() => setOpen(false)} aria-label="Close chat"><X size={19} /></button>
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm" aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex'}>
            <div className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 leading-relaxed ${m.role === 'user' ? 'bg-marigold' : 'bg-teal-soft'}`}>
              {m.content}
              {m.sources?.length > 0 && <p className="mt-2 text-xs text-teal">Sources: {m.sources.join(', ')}</p>}
            </div>
          </div>
        ))}
        {msgs.length === 1 && (
          <div className="flex flex-wrap gap-2">
            {profile.suggestions.map((s) => <button key={s} onClick={() => send(s)} className="rounded-full border border-teal px-3 py-1 text-left text-xs text-teal hover:bg-teal-soft">{s}</button>)}
          </div>
        )}
        {loading && <div className="flex w-fit gap-1 rounded-2xl bg-teal-soft px-3 py-3" aria-label="Assistant is typing">
          {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-teal" style={{ animationDelay: `${d * 0.15}s` }} />)}
        </div>}
        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-800">{error}</p>}
        <div ref={endRef} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(input) }} className="flex gap-2 border-t border-line p-3">
        <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} aria-label="Message" placeholder="Ask a question" className="flex-1 rounded-lg border border-line px-3 py-2 text-sm outline-none focus:border-teal" />
        <button disabled={loading || !input.trim()} aria-label="Send" className="rounded-lg bg-teal px-3 text-white disabled:opacity-40"><Send size={17} /></button>
      </form>
    </div>
  )
}
