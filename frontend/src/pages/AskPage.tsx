import { useState } from 'react'
import { Check, History } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Chat } from '../components/chat/Chat'
import { recentQuestions } from '../data/mockDocuments'
import { useNavigate } from 'react-router-dom'
export default function AskPage() {
  const { docs } = useApp(); const nav = useNavigate(); const [sel, setSel] = useState<string[]>(['d1', 'd3']); const [key, setKey] = useState(0)
  const ready = docs.filter(d => d.status === 'ready'); const chosen = ready.filter(d => sel.includes(d.id))
  const toggle = (id: string) => { setSel(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]); setKey(k => k + 1) }
  return <div className="mx-auto flex h-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-8 sm:py-10 lg:flex-row">
    <aside className="lg:w-72 lg:shrink-0"><h1 className="font-serif text-4xl">Ask Folio</h1><p className="mt-2 text-sm text-muted">Choose the documents Folio may read for this question.</p>
      <fieldset className="mt-5"><legend className="sr-only">Documents for context</legend><div className="space-y-1.5">{ready.map(d => <label key={d.id} className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition ${sel.includes(d.id) ? 'border-accent bg-accent-soft' : 'border-line bg-surface'}`}>
        <input type="checkbox" className="sr-only" checked={sel.includes(d.id)} onChange={() => toggle(d.id)} /><span className={`grid h-4 w-4 shrink-0 place-items-center rounded border ${sel.includes(d.id) ? 'border-accent bg-accent text-white' : 'border-line'}`}>{sel.includes(d.id) && <Check size={12} />}</span><span className="truncate">{d.name.replace(/\.pdf$/, '')}</span></label>)}</div></fieldset>
      <h2 className="mt-8 flex items-center gap-2 text-sm font-medium"><History size={15} />Recent questions</h2><ul className="mt-2 space-y-1 text-sm text-muted">{recentQuestions.map(q => <li key={q}>{q}</li>)}</ul></aside>
    <section aria-label="Conversation" className="flex h-[70vh] min-h-[420px] min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-line bg-surface lg:h-auto">
      {chosen.length ? <Chat key={key} docs={chosen} onCite={c => nav(`/documents/${c.docId}?page=${c.page}`)} welcome={`Ask a question across ${chosen.length} document${chosen.length > 1 ? 's' : ''}.`} suggestions={['What is the remote work policy?', 'How did operating margin change this year?', 'What are the non-functional requirements?']} />
        : <div className="grid h-full place-items-center p-8 text-center text-muted">Select at least one document to start asking.</div>}</section></div>
}
