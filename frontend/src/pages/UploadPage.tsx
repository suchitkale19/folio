import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { UploadCloud, FileText, Check, AlertCircle, Loader2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { fmtSize } from '../utils/format'
import { linkBtn } from '../components/common/ui'
const MAX = 25e6
const steps = ['Uploading document', 'Extracting text', 'Preparing document for search', 'Ready to explore']
interface Item { id: string; name: string; size: number; step: number; progress: number; error?: string }
export default function UploadPage() {
  const { addDoc, toast } = useApp(); const [items, setItems] = useState<Item[]>([]); const [drag, setDrag] = useState(false); const input = useRef<HTMLInputElement>(null); const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearInterval), [])
  const added = useRef(new Set<string>()); const handles = useRef(new Map<string, number>())
  useEffect(() => { items.forEach(x => { if (x.step === 3 && !added.current.has(x.id)) { added.current.add(x.id); clearInterval(handles.current.get(x.id))
    addDoc({ id: 'u' + x.id, name: x.name, size: x.size, pages: Math.max(2, Math.round(x.size / 9e4)), uploaded: new Date().toISOString(), opened: new Date().toISOString(), status: 'ready', type: 'Uploaded', tone: '#536B55', sections: [{ title: 'Document start', page: 1, text: 'Sample placeholder: real text extraction runs once the backend is connected.' }] }); toast(`${x.name} is ready`) } }) }, [items, addDoc, toast])
  const run = (it: Item) => { const t = window.setInterval(() => setItems(all => all.map(x => {
    if (x.id !== it.id || x.step >= 3) return x
    if (x.step === 0) { const p = Math.min(100, x.progress + 8 + Math.random() * 14); return p >= 100 ? { ...x, progress: 100, step: 1 } : { ...x, progress: p } }
    return { ...x, step: x.step + 1 } })), 700); handles.current.set(it.id, t); timers.current.push(t) }
  const take = (files: FileList | null) => { if (!files) return
    Array.from(files).forEach(f => { const id = crypto.randomUUID().slice(0, 8)
      const err = f.type !== 'application/pdf' && !f.name.toLowerCase().endsWith('.pdf') ? 'Only PDF files are supported.' : f.size > MAX ? `Larger than the ${fmtSize(MAX)} limit.` : undefined
      const it: Item = { id, name: f.name, size: f.size, step: 0, progress: 0, error: err }; setItems(a => [it, ...a]); if (err) toast(`${f.name}: ${err}`, 'err'); else run(it) })
    if (input.current) input.current.value = '' }
  return <div className="mx-auto max-w-3xl px-4 py-8 sm:px-8 sm:py-12"><h1 className="font-serif text-4xl sm:text-5xl">Upload documents</h1><p className="mt-2 text-muted">PDF files up to 25 MB each. Add as many as you like.</p>
    <div onDragOver={e => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)} onDrop={e => { e.preventDefault(); setDrag(false); take(e.dataTransfer.files) }}
      className={`mt-8 rounded-2xl border-2 border-dashed px-6 py-14 text-center transition ${drag ? 'border-accent bg-accent-soft' : 'border-line bg-surface'}`}>
      <UploadCloud size={34} className="mx-auto text-accent" /><p className="mt-4 font-serif text-2xl">Drop PDFs here</p><p className="mt-1 text-sm text-muted">or</p>
      <input ref={input} id="file" type="file" accept="application/pdf,.pdf" multiple className="sr-only" onChange={e => take(e.target.files)} />
      <button onClick={() => input.current?.click()} className={linkBtn() + ' mt-3'}>Browse files</button></div>
    {!!items.length && <ul className="mt-8 space-y-3" aria-live="polite">{items.map(it => <li key={it.id} className="rounded-xl border border-line bg-surface p-4">
      <div className="flex items-center gap-3"><FileText size={20} className="shrink-0 text-clay" /><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{it.name}</p><p className="text-xs text-muted">{fmtSize(it.size)}</p></div>
        {it.error ? <span className="flex items-center gap-1 text-xs text-[#B4443A]"><AlertCircle size={14} />Failed</span> : it.step === 3 ? <Link to={`/documents/u${it.id}`} className="text-sm text-accent hover:underline">Open</Link> : <Loader2 size={16} className="animate-spin text-muted" />}</div>
      {it.error ? <p className="mt-2 text-sm text-[#B4443A]">{it.error} Choose a different file.</p> : <>
        <div className="mt-3 h-1 rounded bg-line" role="progressbar" aria-valuenow={Math.round(it.progress)} aria-valuemin={0} aria-valuemax={100}><div className="h-full rounded bg-accent transition-all" style={{ width: `${it.step ? 100 : it.progress}%` }} /></div>
        <ol className="mt-3 grid gap-1.5 text-xs sm:grid-cols-4">{steps.map((s, i) => <li key={s} className={`flex items-center gap-1.5 ${i <= it.step ? 'text-ink' : 'text-muted'}`}>{i < it.step || it.step === 3 ? <Check size={13} className="text-accent" /> : i === it.step ? <Loader2 size={13} className="animate-spin" /> : <span className="h-3 w-3 rounded-full border border-line" />}{s}</li>)}</ol></>}</li>)}</ul>}
    <p className="mt-6 text-xs text-muted">Prototype note: uploads are simulated locally and no file leaves your browser.</p></div>
}
