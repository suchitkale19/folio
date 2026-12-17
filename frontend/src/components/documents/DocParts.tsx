import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { MoreHorizontal, Pencil, Download, Trash2 } from 'lucide-react'
import type { Doc } from '../../types'
import { useApp } from '../../context/AppContext'
import { StatusPill, Modal, Btn } from '../common/ui'
import { fmtDate, fmtSize, timeAgo } from '../../utils/format'

export const Thumb = ({ doc, className = '' }: { doc: Doc; className?: string }) => (
  <div className={`relative overflow-hidden rounded-[3px] border border-line bg-white shadow-soft ${className}`} aria-hidden>
    <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: doc.tone }} />
    <div className="space-y-1.5 p-3 pt-5">{[55, 100, 92, 100, 70, 0, 100, 85, 60].map((w, i) => w ? <div key={i} className="h-[3px] rounded bg-[#E3E1DA]" style={{ width: `${w}%` }} /> : <div key={i} className="h-2" />)}</div></div>)

export function DocMenu({ doc }: { doc: Doc }) {
  const { askRename, askDelete, toast } = useApp(); const [open, setOpen] = useState(false); const r = useRef<HTMLDivElement>(null)
  useEffect(() => { if (!open) return; const f = (e: MouseEvent) => !r.current?.contains(e.target as Node) && setOpen(false); const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); document.addEventListener('mousedown', f); document.addEventListener('keydown', k); return () => { document.removeEventListener('mousedown', f); document.removeEventListener('keydown', k) } }, [open])
  const item = 'flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm hover:bg-accent-soft'
  return <div ref={r} className="relative">
    <button onClick={() => setOpen(o => !o)} aria-label={`Actions for ${doc.name}`} aria-haspopup="menu" aria-expanded={open} className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-accent-soft hover:text-ink"><MoreHorizontal size={18} /></button>
    {open && <div role="menu" className="pop absolute right-0 z-20 mt-1 w-44 overflow-hidden rounded-lg border border-line bg-surface shadow-lift">
      <button role="menuitem" className={item} onClick={() => { setOpen(false); askRename(doc.id) }}><Pencil size={15} />Rename</button>
      <button role="menuitem" className={item} onClick={() => { setOpen(false); toast('Download starts once a backend is connected.') }}><Download size={15} />Download</button>
      <button role="menuitem" className={`${item} text-[#B4443A]`} onClick={() => { setOpen(false); askDelete(doc.id) }}><Trash2 size={15} />Delete</button></div>}</div>
}

export const DocCard = ({ doc }: { doc: Doc }) => (
  <article className="group relative rounded-xl border border-line bg-surface p-4 transition hover:border-accent/60 hover:shadow-soft">
    <Link to={`/documents/${doc.id}`} className="block after:absolute after:inset-0" aria-label={`Open ${doc.name}`}>
      <div className="mb-4 grid h-40 place-items-end justify-center overflow-hidden rounded-lg bg-bg pt-4"><Thumb doc={doc} className="h-full w-28 translate-y-3 transition group-hover:translate-y-1" /></div>
      <h3 className="truncate text-[15px] font-medium">{doc.name.replace(/\.pdf$/, '')}</h3></Link>
    <p className="mt-1 text-xs text-muted">{fmtSize(doc.size)} · {doc.pages} pages · {fmtDate(doc.uploaded)}</p>
    <div className="mt-3 flex items-center justify-between"><StatusPill s={doc.status} /><div className="relative z-10"><DocMenu doc={doc} /></div></div></article>)

export const DocRow = ({ doc }: { doc: Doc }) => (
  <div className="row relative flex items-center gap-4 border-b border-line px-3 py-3 last:border-0 hover:bg-accent-soft/40">
    <Thumb doc={doc} className="hidden h-12 w-9 shrink-0 sm:block" />
    <Link to={`/documents/${doc.id}`} className="min-w-0 flex-1 after:absolute after:inset-0"><p className="truncate text-sm font-medium">{doc.name}</p><p className="text-xs text-muted">{doc.type} · {doc.pages} pages · opened {timeAgo(doc.opened)}</p></Link>
    <span className="hidden w-20 text-sm text-muted md:block">{fmtSize(doc.size)}</span><span className="hidden w-28 text-sm text-muted md:block">{fmtDate(doc.uploaded)}</span>
    <StatusPill s={doc.status} /><div className="relative z-10"><DocMenu doc={doc} /></div></div>)

export function DocModals() {
  const { docs, renameId, deleteId, askRename, askDelete, rename, remove, toast } = useApp()
  const rd = docs.find(d => d.id === renameId), dd = docs.find(d => d.id === deleteId); const [val, setVal] = useState('')
  useEffect(() => { if (rd) setVal(rd.name.replace(/\.pdf$/, '')) }, [rd])
  return <>
    {rd && <Modal title="Rename document" onClose={() => askRename(null)}>
      <form onSubmit={e => { e.preventDefault(); const n = val.trim(); if (!n) return; rename(rd.id, n + '.pdf'); askRename(null); toast('Renamed document') }}>
        <label htmlFor="rn" className="mb-1.5 block text-sm font-medium">Document name</label>
        <input id="rn" value={val} onChange={e => setVal(e.target.value)} className="min-h-[44px] w-full rounded-lg border border-line bg-bg px-3.5 text-sm" />
        <div className="mt-5 flex justify-end gap-2"><Btn type="button" v="ghost" onClick={() => askRename(null)}>Cancel</Btn><Btn type="submit" disabled={!val.trim()}>Save name</Btn></div></form></Modal>}
    {dd && <Modal title="Delete this document?" onClose={() => askDelete(null)}>
      <p className="text-sm text-muted"><strong className="text-ink">{dd.name}</strong> and its conversations will be removed from your library. This can’t be undone.</p>
      <div className="mt-5 flex justify-end gap-2"><Btn v="ghost" onClick={() => askDelete(null)}>Keep document</Btn><Btn v="danger" onClick={() => { remove(dd.id); askDelete(null); toast('Deleted document') }}>Delete document</Btn></div></Modal>}</>
}
