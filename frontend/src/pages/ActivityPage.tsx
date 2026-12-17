import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FileUp, BookOpen, MessageCircle, Search } from 'lucide-react'
import { mockActivity } from '../data/mockDocuments'
import { dayGroup, timeAgo } from '../utils/format'
import { Empty } from '../components/common/ui'
const icon = { upload: FileUp, open: BookOpen, chat: MessageCircle }; const kinds = ['all', 'upload', 'open', 'chat'] as const; const lbl = { all: 'All', upload: 'Uploads', open: 'Opened', chat: 'Conversations' }
export default function ActivityPage() {
  const [k, setK] = useState<typeof kinds[number]>('all'); const [q, setQ] = useState('')
  const list = mockActivity.filter(a => (k === 'all' || a.kind === k) && a.label.toLowerCase().includes(q.toLowerCase()))
  const groups = [...new Set(list.map(a => dayGroup(a.at)))]
  return <div className="mx-auto max-w-3xl px-4 py-8 sm:px-8 sm:py-12"><h1 className="font-serif text-4xl sm:text-5xl">Recent activity</h1>
    <div className="mt-8 flex flex-wrap items-center gap-2"><div className="relative min-w-[180px] flex-1"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" /><label htmlFor="aq" className="sr-only">Search activity</label><input id="aq" value={q} onChange={e => setQ(e.target.value)} placeholder="Search activity" className="min-h-[40px] w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm" /></div>
      <div className="flex flex-wrap gap-1" role="group" aria-label="Filter">{kinds.map(x => <button key={x} aria-pressed={k === x} onClick={() => setK(x)} className={`min-h-[40px] rounded-lg px-3 text-sm ${k === x ? 'bg-accent text-white' : 'border border-line bg-surface'}`}>{lbl[x]}</button>)}</div></div>
    {!list.length ? <Empty title="No activity found" text="Try another filter or search term." /> : groups.map(g => <section key={g} className="mt-10"><h2 className="font-serif text-2xl">{g}</h2>
      <ul className="mt-3 divide-y divide-line border-y border-line">{list.filter(a => dayGroup(a.at) === g).map(a => { const I = icon[a.kind]; return <li key={a.id} className="row flex items-center gap-4 py-3.5"><I size={17} className="shrink-0 text-clay" /><Link to={`/documents/${a.docId}`} className="min-w-0 flex-1 truncate text-sm hover:text-accent">{a.label}</Link><time className="shrink-0 text-xs text-muted">{timeAgo(a.at)}</time></li> })}</ul></section>)}</div>
}
