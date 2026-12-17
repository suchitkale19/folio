import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Doc } from '../types'
import { api } from '../services/api'
interface Toast { id: number; text: string; tone: 'ok' | 'err' }
interface Ctx {
  docs: Doc[]; loading: boolean; addDoc: (d: Doc) => void; rename: (id: string, n: string) => void; remove: (id: string) => void; touch: (id: string) => void
  toast: (t: string, tone?: 'ok' | 'err') => void; toasts: Toast[]
  dark: boolean; setDark: (v: boolean) => void; compact: boolean; setCompact: (v: boolean) => void
  user: { name: string; email: string }; setUser: (u: { name: string; email: string }) => void
  renameId: string | null; deleteId: string | null; askRename: (id: string | null) => void; askDelete: (id: string | null) => void
}
const C = createContext<Ctx>(null as never)
export const useApp = () => useContext(C)
export function AppProvider({ children }: { children: ReactNode }) {
  const [docs, setDocs] = useState<Doc[]>([]); const [loading, setLoading] = useState(true)
  const [toasts, setToasts] = useState<Toast[]>([]); const [dark, setDark] = useState(false); const [compact, setCompact] = useState(false)
  const [user, setUser] = useState({ name: 'Maya Okafor', email: 'maya@folio.app' })
  const [renameId, askRename] = useState<string | null>(null); const [deleteId, askDelete] = useState<string | null>(null)
  useEffect(() => { api.listDocuments().then(d => { setDocs(d); setLoading(false) }) }, [])
  useEffect(() => { document.documentElement.classList.toggle('dark', dark) }, [dark])
  const toast = useCallback((text: string, tone: 'ok' | 'err' = 'ok') => {
    const id = Date.now() + Math.random(); setToasts(t => [...t, { id, text, tone }]); setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3800)
  }, [])
  const v = useMemo<Ctx>(() => ({
    docs, loading, toasts, toast, dark, setDark, compact, setCompact, user, setUser, renameId, deleteId, askRename, askDelete,
    addDoc: d => setDocs(p => [d, ...p]), rename: (id, name) => setDocs(p => p.map(d => d.id === id ? { ...d, name } : d)),
    remove: id => setDocs(p => p.filter(d => d.id !== id)), touch: id => setDocs(p => p.map(d => d.id === id ? { ...d, opened: new Date().toISOString() } : d)),
  }), [docs, loading, toasts, toast, dark, compact, user, renameId, deleteId])
  return <C.Provider value={v}><div className={compact ? 'compact h-full' : 'h-full'}>{children}</div></C.Provider>
}
