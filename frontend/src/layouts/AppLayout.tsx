import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { LayoutGrid, Files, MessageSquareText, History, Settings, Search, Bell, Menu, X, Upload, LogOut, ChevronDown, PanelLeftClose, PanelLeft } from 'lucide-react'
import { Logo, Toasts } from '../components/common/ui'
import { DocModals } from '../components/documents/DocParts'
import { useApp } from '../context/AppContext'

const nav = [{ to: '/dashboard', l: 'Overview', i: LayoutGrid }, { to: '/documents', l: 'My Documents', i: Files }, { to: '/ask', l: 'Ask Folio', i: MessageSquareText }, { to: '/activity', l: 'Recent Activity', i: History }, { to: '/settings', l: 'Settings', i: Settings }]

export default function AppLayout() {
  const { user, docs, toast } = useApp(); const nav2 = useNavigate(); const loc = useLocation()
  const [drawer, setDrawer] = useState(false); const [slim, setSlim] = useState(false); const [menu, setMenu] = useState(false); const [bell, setBell] = useState(false); const [q, setQ] = useState('')
  const um = useRef<HTMLDivElement>(null)
  useEffect(() => { setDrawer(false) }, [loc.pathname])
  useEffect(() => { const f = (e: MouseEvent) => { if (!um.current?.contains(e.target as Node)) { setMenu(false); setBell(false) } }; document.addEventListener('mousedown', f); return () => document.removeEventListener('mousedown', f) }, [])
  const used = docs.reduce((a, d) => a + d.size, 0) / 1e6, pct = Math.min(100, (used / 50) * 100)
  const side = (collapsed: boolean) => <div className="flex h-full flex-col bg-side px-3 py-5 text-[#D9DCD3]">
    <div className={`mb-8 flex items-center ${collapsed ? 'justify-center' : 'justify-between px-2'}`}>{collapsed ? <span className="font-serif text-2xl text-[#F8F7F3]">F</span> : <Logo light to="/dashboard" />}</div>
    <NavLink to="/upload" className={`mb-5 flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-clay text-sm font-medium text-white hover:brightness-105 ${collapsed ? '' : 'mx-1'}`} aria-label="Upload document"><Upload size={16} />{!collapsed && 'Upload document'}</NavLink>
    <nav aria-label="Main" className="space-y-0.5">{nav.map(n => <NavLink key={n.to} to={n.to} title={n.l} className={({ isActive }) => `flex min-h-[42px] items-center gap-3 rounded-lg px-3 text-sm transition ${collapsed ? 'justify-center' : ''} ${isActive ? 'bg-[#2F3A2F] text-white' : 'hover:bg-white/5'}`}><n.i size={18} />{!collapsed && n.l}</NavLink>)}</nav>
    {!collapsed && <div className="mt-auto rounded-lg bg-white/5 p-3.5"><div className="flex justify-between text-xs"><span>Library</span><span>{used.toFixed(1)} of 50 MB</span></div><div className="mt-2 h-1 rounded bg-white/10"><div className="h-full rounded bg-clay" style={{ width: `${pct}%` }} /></div></div>}</div>
  return <div className="flex h-full">
    <aside className={`hidden shrink-0 transition-[width] md:block ${slim ? 'w-[72px]' : 'w-64'}`}>{side(slim)}</aside>
    {drawer && <div className="fixed inset-0 z-40 md:hidden"><div className="absolute inset-0 bg-black/50" onClick={() => setDrawer(false)} /><div className="pop absolute inset-y-0 left-0 w-72">{side(false)}</div></div>}
    <div className="flex min-w-0 flex-1 flex-col">
      <header className="flex h-16 shrink-0 items-center gap-2 border-b border-line bg-bg px-3 sm:px-6">
        <button className="grid h-10 w-10 place-items-center rounded-lg hover:bg-accent-soft md:hidden" onClick={() => setDrawer(d => !d)} aria-label={drawer ? 'Close menu' : 'Open menu'}>{drawer ? <X size={20} /> : <Menu size={20} />}</button>
        <button className="hidden h-10 w-10 place-items-center rounded-lg text-muted hover:bg-accent-soft md:grid" onClick={() => setSlim(s => !s)} aria-label="Toggle sidebar">{slim ? <PanelLeft size={18} /> : <PanelLeftClose size={18} />}</button>
        <form role="search" className="relative max-w-md flex-1" onSubmit={e => { e.preventDefault(); nav2(`/documents?q=${encodeURIComponent(q)}`) }}>
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" /><label htmlFor="gs" className="sr-only">Search documents</label>
          <input id="gs" value={q} onChange={e => setQ(e.target.value)} placeholder="Search your library" className="min-h-[40px] w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm" /></form>
        <div ref={um} className="ml-auto flex items-center gap-1">
          <div className="relative"><button onClick={() => { setBell(b => !b); setMenu(false) }} aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-lg hover:bg-accent-soft"><Bell size={18} /><span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-clay" /></button>
            {bell && <div className="pop absolute right-0 z-30 mt-1 w-72 rounded-lg border border-line bg-surface p-4 text-sm shadow-lift"><p className="font-medium">Company Leave Policy</p><p className="mt-1 text-muted">is still being prepared for search.</p></div>}</div>
          <div className="relative"><button onClick={() => { setMenu(m => !m); setBell(false) }} aria-haspopup="menu" aria-expanded={menu} className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-accent-soft"><span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-xs font-semibold text-white">{user.name.split(' ').map(s => s[0]).join('')}</span><ChevronDown size={14} className="hidden text-muted sm:block" /></button>
            {menu && <div role="menu" className="pop absolute right-0 z-30 mt-1 w-56 overflow-hidden rounded-lg border border-line bg-surface shadow-lift"><div className="border-b border-line px-3.5 py-3"><p className="text-sm font-medium">{user.name}</p><p className="truncate text-xs text-muted">{user.email}</p></div>
              <button role="menuitem" className="flex w-full items-center gap-2 px-3.5 py-2.5 text-sm hover:bg-accent-soft" onClick={() => { setMenu(false); nav2('/settings') }}><Settings size={15} />Settings</button>
              <button role="menuitem" className="flex w-full items-center gap-2 px-3.5 py-2.5 text-sm hover:bg-accent-soft" onClick={() => { toast('Signed out'); nav2('/') }}><LogOut size={15} />Sign out</button></div>}</div></div></header>
      <main className="min-h-0 flex-1 overflow-y-auto"><Outlet /></main></div>
    <DocModals /><Toasts /></div>
}
