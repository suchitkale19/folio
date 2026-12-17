import { useMemo, useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { LayoutGrid, List, Search, Upload } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { DocCard, DocRow } from '../components/documents/DocParts'
import { Empty, linkBtn } from '../components/common/ui'
const sel = 'min-h-[40px] rounded-lg border border-line bg-surface px-3 text-sm'
export default function DocumentsPage() {
  const { docs, loading } = useApp(); const [sp, setSp] = useSearchParams(); const [q, setQ] = useState(sp.get('q') ?? '')
  const [view, setView] = useState<'grid' | 'list'>('grid'); const [type, setType] = useState('all'); const [status, setStatus] = useState('all'); const [sort, setSort] = useState('recent')
  useEffect(() => { setQ(sp.get('q') ?? '') }, [sp])
  const types = useMemo(() => [...new Set(docs.map(d => d.type))], [docs])
  const list = useMemo(() => docs.filter(d => d.name.toLowerCase().includes(q.toLowerCase()) && (type === 'all' || d.type === type) && (status === 'all' || d.status === status))
    .sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : sort === 'size' ? b.size - a.size : +new Date(b.uploaded) - +new Date(a.uploaded)), [docs, q, type, status, sort])
  return <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><h1 className="font-serif text-4xl sm:text-5xl">My documents</h1><p className="mt-2 text-muted">{docs.length} documents in your library</p></div>
      <Link to="/upload" className={linkBtn()}><Upload size={16} />Upload document</Link></div>
    <div className="mt-8 flex flex-wrap items-center gap-2">
      <div className="relative min-w-[200px] flex-1"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" /><label htmlFor="dq" className="sr-only">Search documents</label><input id="dq" value={q} onChange={e => { setQ(e.target.value); setSp(e.target.value ? { q: e.target.value } : {}, { replace: true }) }} placeholder="Search by name" className={`${sel} w-full pl-9`} /></div>
      <label className="sr-only" htmlFor="ft">Type</label><select id="ft" className={sel} value={type} onChange={e => setType(e.target.value)}><option value="all">All types</option>{types.map(t => <option key={t}>{t}</option>)}</select>
      <label className="sr-only" htmlFor="fs">Status</label><select id="fs" className={sel} value={status} onChange={e => setStatus(e.target.value)}><option value="all">Any status</option><option value="ready">Ready</option><option value="processing">Processing</option><option value="failed">Failed</option></select>
      <label className="sr-only" htmlFor="so">Sort</label><select id="so" className={sel} value={sort} onChange={e => setSort(e.target.value)}><option value="recent">Recently added</option><option value="name">Name</option><option value="size">File size</option></select>
      <div className="flex rounded-lg border border-line bg-surface p-0.5" role="group" aria-label="View">{(['grid', 'list'] as const).map(v => <button key={v} onClick={() => setView(v)} aria-pressed={view === v} aria-label={`${v} view`} className={`grid h-9 w-9 place-items-center rounded-md ${view === v ? 'bg-accent text-white' : 'text-muted'}`}>{v === 'grid' ? <LayoutGrid size={16} /> : <List size={16} />}</button>)}</div></div>
    <div className="mt-6">{loading ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2, 3, 4, 5].map(i => <div key={i} className="h-72 animate-pulse rounded-xl bg-line" />)}</div>
      : !docs.length ? <Empty title="Your library is empty" text="Upload your first PDF and it will appear here, ready to read." action={<Link to="/upload" className={linkBtn()}>Upload document</Link>} />
      : !list.length ? <Empty title="No documents match" text="Try a different name, or clear the type and status filters." action={<button className={linkBtn('outline')} onClick={() => { setQ(''); setType('all'); setStatus('all'); setSp({}) }}>Clear filters</button>} />
      : view === 'grid' ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map(d => <DocCard key={d.id} doc={d} />)}</div>
      : <div className="rounded-xl border border-line bg-surface">{list.map(d => <DocRow key={d.id} doc={d} />)}</div>}</div></div>
}
