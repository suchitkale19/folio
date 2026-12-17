import { useEffect, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, List, ArrowLeft } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Chat } from '../components/chat/Chat'
import { Thumb } from '../components/documents/DocParts'
import { Empty, linkBtn, StatusPill } from '../components/common/ui'
import { suggestions } from '../data/mockDocuments'
import type { Doc } from '../types'

const sectionAt = (d: Doc, p: number) => [...d.sections].reverse().find(s => s.page <= p) ?? d.sections[0]
function Page({ doc, page, zoom }: { doc: Doc; page: number; zoom: number }) {
  const s = sectionAt(doc, page); const start = s.page === page
  return <div className="mx-auto origin-top rounded-[3px] bg-white p-[8%] text-[#20231F] shadow-lift" style={{ width: `${zoom}%`, aspectRatio: '1 / 1.3', maxWidth: 'none' }}>
    <div className="h-full overflow-hidden">{start ? <><h2 className="font-serif text-[clamp(1.2rem,2.6vw,2rem)] leading-tight">{s.title}</h2><p className="mt-[4%] font-serif text-[clamp(.8rem,1.35vw,1.05rem)] leading-[1.75]"><mark className="rounded bg-[#F3D9CC] px-0.5">{s.text}</mark></p></>
      : <><p className="text-xs text-[#777A73]">{s.title} (continued)</p><p className="mt-[4%] font-serif text-[clamp(.8rem,1.35vw,1.05rem)] leading-[1.75]">{s.text}</p></>}
      <div className="mt-[6%] space-y-[2.2%]">{[100, 96, 100, 88, 100, 94, 72, 0, 100, 90, 100, 64].map((w, i) => w ? <div key={i} className="h-[5px] rounded bg-[#ECEAE3]" style={{ width: w + '%' }} /> : <div key={i} className="h-3" />)}</div></div>
    <p className="mt-2 text-right text-xs text-[#777A73]">{page}</p></div>
}
export default function DocumentWorkspacePage() {
  const { id } = useParams(); const { docs, loading, touch } = useApp(); const doc = docs.find(d => d.id === id)
  const [sp] = useSearchParams(); const [page, setPage] = useState(Number(sp.get('page')) || 1); const [zoom, setZoom] = useState(80)
  const [tab, setTab] = useState<'chat' | 'summary' | 'notes'>('chat'); const [mobile, setMobile] = useState<'read' | 'chat'>('read'); const [nav, setNav] = useState(false)
  const [w, setW] = useState(400); const [notes, setNotes] = useState(''); const drag = useRef(false)
  useEffect(() => { if (id) touch(id) }, [id]) // eslint-disable-line
  useEffect(() => { const m = (e: PointerEvent) => { if (drag.current) setW(Math.min(640, Math.max(320, window.innerWidth - e.clientX))) }; const u = () => { drag.current = false }; window.addEventListener('pointermove', m); window.addEventListener('pointerup', u); return () => { window.removeEventListener('pointermove', m); window.removeEventListener('pointerup', u) } }, [])
  if (loading) return <div className="p-8"><div className="h-96 animate-pulse rounded-xl bg-line" /></div>
  if (!doc) return <Empty title="Document not found" text="It may have been deleted or renamed." action={<Link to="/documents" className={linkBtn()}>Back to library</Link>} />
  const go = (p: number) => { setPage(Math.min(doc.pages, Math.max(1, p))); setMobile('read'); setNav(false) }
  const ib = 'grid h-9 w-9 place-items-center rounded-lg hover:bg-accent-soft disabled:opacity-40'
  const contents = <div className="space-y-5"><div><h3 className="mb-2 px-1 text-sm font-medium">Contents</h3>{doc.sections.map(s => <button key={s.title} onClick={() => go(s.page)} className={`flex w-full justify-between gap-2 rounded-md px-2 py-2 text-left text-sm hover:bg-accent-soft ${sectionAt(doc, page) === s ? 'bg-accent-soft font-medium' : ''}`}><span>{s.title}</span><span className="text-muted">{s.page}</span></button>)}</div>
    <div><h3 className="mb-2 px-1 text-sm font-medium">Pages</h3><div className="grid grid-cols-3 gap-2 px-1 lg:grid-cols-2">{Array.from({ length: Math.min(doc.pages, 12) }, (_, i) => i + 1).map(p => <button key={p} onClick={() => go(p)} aria-label={`Go to page ${p}`} aria-current={p === page} className={`rounded p-1 ${p === page ? 'ring-2 ring-accent' : ''}`}><Thumb doc={doc} className="h-20 w-full" /><span className="text-xs text-muted">{p}</span></button>)}</div></div></div>
  const chat = <Chat key={doc.id} docs={[doc]} suggestions={suggestions} welcome={`Ask anything about ${doc.name.replace(/\.pdf$/, '')}.`} onCite={c => go(c.page)} />
  const right = <div className="flex h-full min-h-0 flex-col"><div role="tablist" className="flex border-b border-line px-2">{(['chat', 'summary', 'notes'] as const).map(t => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`px-4 py-3 text-sm capitalize ${tab === t ? 'border-b-2 border-accent font-medium' : 'text-muted'}`}>{t}</button>)}</div>
    <div className="min-h-0 flex-1">{tab === 'chat' ? chat : tab === 'summary' ? <div className="space-y-4 overflow-y-auto p-5"><p className="rounded-lg bg-accent-soft px-3 py-2 text-xs text-accent">Demo mode: this outline is built from sample text, not a generated summary.</p>{doc.sections.map(s => <div key={s.title}><h3 className="font-serif text-xl">{s.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p><button className="mt-1 text-xs text-accent hover:underline" onClick={() => go(s.page)}>Page {s.page}</button></div>)}</div>
      : <div className="flex h-full flex-col p-4"><label htmlFor="notes" className="sr-only">Notes</label><textarea id="notes" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Jot down what matters on page by page. Notes stay in this session for now." className="min-h-[200px] w-full flex-1 resize-none rounded-lg border border-line bg-surface p-3 text-sm" /></div>}</div></div>
  const reader = <div className="flex h-full min-w-0 flex-col"><div className="flex flex-wrap items-center gap-1 border-b border-line bg-surface px-3 py-2">
      <button className={ib + ' lg:hidden'} onClick={() => setNav(n => !n)} aria-label="Contents"><List size={18} /></button>
      <button className={ib} onClick={() => go(page - 1)} disabled={page <= 1} aria-label="Previous page"><ChevronLeft size={18} /></button>
      <span className="px-1 text-sm tabular-nums">Page {page} of {doc.pages}</span>
      <button className={ib} onClick={() => go(page + 1)} disabled={page >= doc.pages} aria-label="Next page"><ChevronRight size={18} /></button>
      <div className="ml-auto flex items-center gap-1"><button className={ib} onClick={() => setZoom(z => Math.max(50, z - 10))} aria-label="Zoom out"><ZoomOut size={17} /></button><span className="w-10 text-center text-xs text-muted">{zoom}%</span><button className={ib} onClick={() => setZoom(z => Math.min(130, z + 10))} aria-label="Zoom in"><ZoomIn size={17} /></button></div></div>
    {nav && <div className="max-h-64 overflow-y-auto border-b border-line bg-surface p-3 lg:hidden">{contents}</div>}
    <div className="min-h-0 flex-1 overflow-auto bg-[#EFEDE6] p-4 dark:bg-[#121513] sm:p-8"><Page doc={doc} page={page} zoom={zoom} /></div></div>
  return <div className="flex h-full flex-col">
    <div className="flex items-center gap-3 border-b border-line px-3 py-2.5 sm:px-5"><Link to="/documents" aria-label="Back to library" className="grid h-9 w-9 place-items-center rounded-lg hover:bg-accent-soft"><ArrowLeft size={18} /></Link>
      <h1 className="min-w-0 flex-1 truncate font-serif text-xl sm:text-2xl">{doc.name.replace(/\.pdf$/, '')}</h1><StatusPill s={doc.status} /></div>
    <div className="flex border-b border-line lg:hidden" role="tablist">{(['read', 'chat'] as const).map(t => <button key={t} role="tab" aria-selected={mobile === t} onClick={() => setMobile(t)} className={`flex-1 py-3 text-sm ${mobile === t ? 'border-b-2 border-accent font-medium' : 'text-muted'}`}>{t === 'read' ? 'Read' : 'Ask & notes'}</button>)}</div>
    <div className="hidden min-h-0 flex-1 lg:flex"><nav aria-label="Document navigation" className="w-56 shrink-0 overflow-y-auto border-r border-line p-3">{contents}</nav>
      <div className="min-w-0 flex-1">{reader}</div>
      <div onPointerDown={e => { e.preventDefault(); drag.current = true }} role="separator" aria-label="Resize panel" className="w-1.5 cursor-col-resize bg-line transition hover:bg-accent" />
      <aside aria-label="Conversation" className="shrink-0 bg-bg" style={{ width: w }}>{right}</aside></div>
    <div className="min-h-0 flex-1 lg:hidden">{mobile === 'read' ? reader : right}</div></div>
}
