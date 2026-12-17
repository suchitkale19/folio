import { Link } from 'react-router-dom'
import { FileSearch, MessageSquareQuote, ScrollText, FolderTree, Upload, BookOpenText, Lightbulb } from 'lucide-react'
import { Logo, linkBtn } from '../components/common/ui'
const feats = [
  { i: MessageSquareQuote, t: 'Ask questions about documents', d: 'Ask in plain language and get an answer that points to the exact page it came from.' },
  { i: FileSearch, t: 'Find information instantly', d: 'Search across your whole library for a clause, a figure or a name.' },
  { i: ScrollText, t: 'Understand lengthy PDFs', d: 'Get a short summary of a 100-page report, then dive into the sections that matter.' },
  { i: FolderTree, t: 'Keep research organized', d: 'Rename, sort and filter documents, and pick up each conversation where you left it.' }]
const steps = [{ i: Upload, t: 'Upload', d: 'Drop in one or many PDFs. Folio reads and prepares them for search.' }, { i: BookOpenText, t: 'Explore', d: 'Read in a calm workspace with page thumbnails and a contents list.' }, { i: Lightbulb, t: 'Understand', d: 'Ask questions beside the page and check every source with one click.' }]
export default function LandingPage() {
  return <div className="min-h-full bg-bg">
    <header className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5"><Logo />
      <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-muted md:flex"><a href="#product" className="hover:text-ink">Product</a><a href="#features" className="hover:text-ink">Features</a><a href="#how" className="hover:text-ink">How it works</a></nav>
      <div className="flex items-center gap-2"><Link to="/login" className="px-3 text-sm hover:text-accent">Sign in</Link><Link to="/register" className={linkBtn() + ' !min-h-[40px]'}>Get started</Link></div></header>
    <section id="product" className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-10 lg:grid-cols-[1fr_1.1fr] lg:pt-20">
      <div><h1 className="font-serif text-5xl leading-[1.05] sm:text-6xl">Make every document make sense.</h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">Folio is a reading workspace for PDFs. Upload a contract, a report or a paper, then ask what you need to know and follow each answer back to its page.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/register" className={linkBtn()}>Start reading</Link><a href="#features" className={linkBtn('outline')}>Explore features</a></div>
        <p className="mt-6 text-sm text-muted">Your documents. Understood.</p></div>
      <div className="relative mx-auto h-[400px] w-full max-w-xl sm:h-[460px]" aria-hidden>
        <div className="absolute left-0 top-10 h-[340px] w-[56%] -rotate-6 rounded-md border border-line bg-surface p-5 shadow-soft sm:h-[400px]"><div className="h-1.5 w-12 rounded bg-clay" /><p className="mt-4 font-serif text-xl">Annual Financial Report</p><div className="mt-4 space-y-2">{[100, 90, 96, 60, 100, 84, 92].map((w, i) => <div key={i} className="h-1.5 rounded bg-line" style={{ width: w + '%' }} />)}</div></div>
        <div className="absolute left-[14%] top-4 h-[340px] w-[58%] rotate-1 rounded-md border border-line bg-white p-6 shadow-lift sm:h-[410px]">
          <p className="font-serif text-2xl text-[#20231F]">2.1 Management discussion</p>
          <div className="mt-4 space-y-2.5">{[100, 95, 100].map((w, i) => <div key={i} className="h-1.5 rounded bg-[#E3E1DA]" style={{ width: w + '%' }} />)}<p className="rounded bg-[#F3D9CC] px-1.5 py-1 text-[11px] leading-snug text-[#20231F]">Operating margin improved from 9.1% to 12.4%</p>{[88, 100, 70].map((w, i) => <div key={i} className="h-1.5 rounded bg-[#E3E1DA]" style={{ width: w + '%' }} />)}</div><p className="absolute bottom-4 right-5 text-xs text-[#777A73]">22</p></div>
        <div className="absolute bottom-0 right-0 w-[62%] rounded-xl border border-line bg-surface p-4 shadow-lift"><p className="ml-auto w-fit rounded-2xl rounded-br-sm bg-accent px-3 py-2 text-xs text-white">Why did margin improve?</p>
          <p className="mt-3 text-xs leading-relaxed">Hosting costs fell 7% after the infrastructure migration finished in Q2.</p><span className="mt-2 inline-block rounded border border-line px-2 py-1 text-[11px]">Financial Report · p. 22</span></div></div></section>
    <section id="features" className="border-y border-line bg-surface py-20"><div className="mx-auto max-w-6xl px-5"><h2 className="max-w-lg font-serif text-4xl leading-tight">Built for people who read to decide.</h2>
      <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">{feats.map(f => <div key={f.t} className="flex gap-4"><f.i size={22} className="mt-1 shrink-0 text-accent" /><div><h3 className="text-lg font-medium">{f.t}</h3><p className="mt-1.5 max-w-sm leading-relaxed text-muted">{f.d}</p></div></div>)}</div></div></section>
    <section id="how" className="mx-auto max-w-6xl px-5 py-20"><h2 className="font-serif text-4xl">From file to answer in three steps</h2>
      <ol className="mt-10 grid gap-0 border-l border-line sm:grid-cols-3 sm:border-l-0 sm:border-t">{steps.map((s, n) => <li key={s.t} className="relative py-6 pl-8 sm:pl-0 sm:pr-8 sm:pt-8"><span className="absolute -left-[5px] top-8 h-2.5 w-2.5 rounded-full bg-clay sm:-top-[5px] sm:left-0" /><span className="text-sm text-muted">Step {n + 1}</span><h3 className="mt-1 font-serif text-2xl">{s.t}</h3><p className="mt-2 max-w-xs text-muted">{s.d}</p></li>)}</ol></section>
    <section className="mx-5 mb-16 max-w-6xl rounded-2xl bg-side px-8 py-16 text-center text-[#F8F7F3] lg:mx-auto"><h2 className="mx-auto max-w-xl font-serif text-4xl leading-tight">Bring your next long document.</h2><p className="mx-auto mt-4 max-w-md text-[#B9BDB3]">Upload a PDF and ask your first question in a minute.</p><Link to="/register" className={linkBtn('clay') + ' mt-8'}>Start reading</Link></section>
    <footer className="border-t border-line"><div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center"><Logo /><nav aria-label="Footer" className="flex gap-6"><a href="#product" className="hover:text-ink">Product</a><a href="#features" className="hover:text-ink">Features</a><Link to="/login" className="hover:text-ink">Sign in</Link></nav><p>© 2026 Folio. All rights reserved.</p></div></footer></div>
}
