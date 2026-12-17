import { Link } from 'react-router-dom'
import { Upload, MessageSquareText, Files, FileUp, BookOpen, MessageCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { mockActivity } from '../data/mockDocuments'
import { DocCard } from '../components/documents/DocParts'
import { timeAgo, fmtSize } from '../utils/format'
const icon = { upload: FileUp, open: BookOpen, chat: MessageCircle }
export default function DashboardPage() {
  const { user, docs, loading } = useApp(); const h = new Date().getHours(); const g = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
  const recent = [...docs].sort((a, b) => +new Date(b.opened) - +new Date(a.opened)).slice(0, 4)
  const used = docs.reduce((a, d) => a + d.size, 0)
  const qa = [{ to: '/upload', l: 'Upload document', i: Upload }, { to: '/ask', l: 'Ask a question', i: MessageSquareText }, { to: '/documents', l: 'Browse library', i: Files }]
  return <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
    <h1 className="font-serif text-4xl sm:text-5xl">{g}, {user.name.split(' ')[0]}.</h1><p className="mt-2 text-lg text-muted">Pick up where your thinking left off.</p>
    <div className="mt-8 flex flex-wrap gap-3">{qa.map((q, i) => <Link key={q.to} to={q.to} className={`inline-flex min-h-[44px] items-center gap-2.5 rounded-lg px-4 text-sm font-medium transition ${i === 0 ? 'bg-accent text-white hover:brightness-110' : 'border border-line bg-surface hover:border-accent'}`}><q.i size={17} />{q.l}</Link>)}</div>
    <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_320px]">
      <section><div className="mb-4 flex items-baseline justify-between"><h2 className="font-serif text-2xl">Continue reading</h2><Link to="/documents" className="text-sm text-accent hover:underline">View all</Link></div>
        <div className="grid gap-4 sm:grid-cols-2">{loading ? [0, 1].map(i => <div key={i} className="h-72 animate-pulse rounded-xl bg-line" />) : recent.map(d => <DocCard key={d.id} doc={d} />)}</div></section>
      <aside className="space-y-10"><section><h2 className="font-serif text-2xl">Recent activity</h2>
        <ul className="mt-4 space-y-4 border-l border-line pl-5">{mockActivity.slice(0, 5).map(a => { const I = icon[a.kind]; return <li key={a.id} className="relative text-sm"><I size={14} className="absolute -left-[28px] top-0.5 rounded-full bg-bg text-clay" /><Link to={`/documents/${a.docId}`} className="hover:text-accent">{a.label}</Link><p className="text-xs text-muted">{timeAgo(a.at)}</p></li> })}</ul></section>
        <section><h2 className="font-serif text-2xl">Storage</h2><p className="mt-3 text-sm text-muted">{fmtSize(used)} of 50 MB used across {docs.length} documents</p><div className="mt-3 h-1.5 rounded bg-line"><div className="h-full rounded bg-accent" style={{ width: `${Math.min(100, used / 5e5)}%` }} /></div></section></aside></div></div>
}
