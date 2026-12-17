import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, AlertCircle, X, Loader2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import type { Status } from '../../types'

export const Logo = ({ light = false, to = '/' }: { light?: boolean; to?: string }) => (
  <Link to={to} className="inline-flex items-center gap-2.5" aria-label="Folio home">
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden><rect x="3" y="2" width="16" height="21" rx="2" fill="#D97757" opacity=".9" transform="rotate(-8 11 12)"/><rect x="7" y="3" width="16" height="21" rx="2" fill={light ? '#F8F7F3' : '#536B55'}/><path d="M11 9h8M11 13h8M11 17h5" stroke={light ? '#20251F' : '#F8F7F3'} strokeWidth="1.4" strokeLinecap="round"/></svg>
    <span className={`font-serif text-2xl leading-none ${light ? 'text-[#F8F7F3]' : 'text-ink'}`}>Folio</span>
  </Link>)

type BV = 'primary' | 'ghost' | 'outline' | 'danger' | 'clay'
const bv: Record<BV, string> = {
  primary: 'bg-accent text-white hover:brightness-110', clay: 'bg-clay text-white hover:brightness-105',
  ghost: 'text-ink hover:bg-accent-soft', outline: 'border border-line bg-surface text-ink hover:border-accent', danger: 'bg-[#B4443A] text-white hover:brightness-110' }
export const Btn = ({ v = 'primary', className = '', ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { v?: BV }) =>
  <button {...p} className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition disabled:opacity-50 ${bv[v]} ${className}`} />
export const linkBtn = (v: BV = 'primary') => `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition ${bv[v]}`

const st: Record<Status, [string, string]> = { ready: ['Ready', 'bg-accent-soft text-accent'], processing: ['Processing', 'bg-[#F7E4DA] text-[#A8502F]'], failed: ['Failed', 'bg-[#F5DAD7] text-[#9A3128]'] }
export const StatusPill = ({ s }: { s: Status }) => <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${st[s][1]}`}>{s === 'processing' && <Loader2 size={11} className="animate-spin" />}{st[s][0]}</span>

export function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); ref.current?.querySelector<HTMLElement>('input,button')?.focus(); return () => window.removeEventListener('keydown', k) }, [onClose])
  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#20231F]/50 p-4 sm:items-center" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <div ref={ref} role="dialog" aria-modal="true" aria-label={title} className="pop w-full max-w-md rounded-xl border border-line bg-surface p-6 shadow-lift">
      <div className="mb-4 flex items-start justify-between"><h2 className="font-serif text-2xl">{title}</h2><button onClick={onClose} aria-label="Close" className="rounded p-1 text-muted hover:text-ink"><X size={18} /></button></div>{children}</div></div>
}

export const Toasts = () => { const { toasts } = useApp(); return <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2" aria-live="polite">
  {toasts.map(t => <div key={t.id} className="pop pointer-events-auto flex items-center gap-2.5 rounded-lg border border-line bg-surface px-4 py-3 text-sm shadow-lift">
    {t.tone === 'ok' ? <CheckCircle2 size={16} className="text-accent" /> : <AlertCircle size={16} className="text-clay" />}{t.text}</div>)}</div> }

export const Empty = ({ title, text, action }: { title: string; text: string; action?: ReactNode }) =>
  <div className="mx-auto flex max-w-sm flex-col items-center py-16 text-center">
    <div className="relative mb-6 h-24 w-20"><div className="absolute inset-0 -rotate-6 rounded-md border border-line bg-surface" /><div className="absolute inset-0 rotate-3 rounded-md border border-line bg-surface p-3 shadow-soft"><div className="space-y-2">{[60, 90, 75, 40].map(w => <div key={w} className="h-1.5 rounded bg-line" style={{ width: `${w}%` }} />)}</div></div></div>
    <h3 className="font-serif text-2xl">{title}</h3><p className="mt-2 text-sm text-muted">{text}</p><div className="mt-5">{action}</div></div>

export const Field = ({ label, error, id, ...p }: { label: string; error?: string; id: string } & React.InputHTMLAttributes<HTMLInputElement>) =>
  <div><label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
    <input id={id} {...p} aria-invalid={!!error} aria-describedby={error ? id + '-e' : undefined} className={`min-h-[44px] w-full rounded-lg border bg-surface px-3.5 text-sm transition placeholder:text-muted/70 focus:border-accent ${error ? 'border-[#B4443A]' : 'border-line'}`} />
    {error && <p id={id + '-e'} className="mt-1.5 text-xs text-[#B4443A]">{error}</p>}</div>
