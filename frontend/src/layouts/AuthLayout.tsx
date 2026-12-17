import { Outlet } from 'react-router-dom'
import { Logo, Toasts } from '../components/common/ui'
export default function AuthLayout() {
  return <div className="grid min-h-full lg:grid-cols-[1.05fr_1fr]">
    <aside className="relative hidden overflow-hidden bg-side p-12 text-[#F8F7F3] lg:flex lg:flex-col">
      <Logo light />
      <div className="mt-auto mb-12 max-w-md"><h2 className="font-serif text-5xl leading-[1.08]">Read less hunting. Know more.</h2>
        <p className="mt-5 text-[#B9BDB3]">Folio keeps every answer tied to the page it came from, so you can trust what you read.</p></div>
      <div className="absolute -right-10 top-24 w-72 rotate-6 rounded-md bg-[#F8F7F3] p-6 text-ink shadow-lift" aria-hidden>
        <p className="font-serif text-xl">4.2 Remote work</p><div className="mt-3 space-y-2">{[100, 94, 100, 70].map((w, i) => <div key={i} className="h-1.5 rounded bg-[#D8D5CB]" style={{ width: w + '%' }} />)}</div>
        <p className="mt-3 rounded bg-[#F3D9CC] px-1.5 py-1 text-xs">up to three days per week</p><p className="mt-3 text-right text-xs text-muted">12</p></div></aside>
    <main className="flex flex-col px-6 py-8 sm:px-12"><div className="lg:hidden"><Logo /></div>
      <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10"><Outlet /></div></main><Toasts /></div>
}
