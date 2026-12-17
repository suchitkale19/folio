// Mock service layer. Replace the bodies with fetch() calls when the backend is ready.
import type { Doc, Msg } from '../types'
import { mockDocuments } from '../data/mockDocuments'
const wait = (ms: number) => new Promise(r => setTimeout(r, ms))
export const api = {
  async listDocuments(): Promise<Doc[]> { await wait(700); return mockDocuments },
  /** Demo only: picks a section by keyword overlap. Not real retrieval or AI. */
  async ask(question: string, docs: Doc[]): Promise<Msg> {
    await wait(1100)
    const words = question.toLowerCase().split(/\W+/).filter(w => w.length > 3)
    const pool = docs.flatMap(d => d.sections.map(s => ({ d, s })))
    const scored = pool.map(p => ({ p, n: words.filter(w => (p.s.text + p.s.title).toLowerCase().includes(w)).length }))
    const hits = scored.sort((a, b) => b.n - a.n).slice(0, 2).map(x => x.p)
    if (!hits.length) return { id: crypto.randomUUID(), role: 'assistant', text: 'Select at least one ready document so I have something to read.' }
    return { id: crypto.randomUUID(), role: 'assistant',
      text: hits.map(h => `**${h.s.title}.** ${h.s.text}`).join('\n\n'),
      cites: hits.map(h => ({ docId: h.d.id, page: h.s.page })) }
  },
}
