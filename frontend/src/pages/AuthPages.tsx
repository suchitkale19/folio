import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { Btn, Field } from '../components/common/ui'
import { useApp } from '../context/AppContext'
const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const Pw = ({ id, label, value, onChange, error, auto }: { id: string; label: string; value: string; onChange: (v: string) => void; error?: string; auto: string }) => {
  const [show, setShow] = useState(false)
  return <div className="relative"><Field id={id} label={label} type={show ? 'text' : 'password'} value={value} onChange={e => onChange(e.target.value)} error={error} autoComplete={auto} />
    <button type="button" onClick={() => setShow(s => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-2 top-[34px] grid h-8 w-8 place-items-center text-muted hover:text-ink">{show ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
}
export function LoginPage() {
  const nav = useNavigate(); const { toast, setUser } = useApp(); const [f, setF] = useState({ email: '', pw: '' }); const [e, setE] = useState<Record<string, string>>({})
  const submit = (ev: FormEvent) => { ev.preventDefault(); const er: Record<string, string> = {}
    if (!re.test(f.email)) er.email = 'Enter a valid email address, like name@company.com.'; if (!f.pw) er.pw = 'Enter your password.'; setE(er)
    if (!Object.keys(er).length) { setUser({ name: 'Maya Okafor', email: f.email }); toast('Welcome back'); nav('/dashboard') } }
  return <form onSubmit={submit} noValidate className="space-y-5"><div><h1 className="font-serif text-4xl">Welcome back</h1><p className="mt-2 text-sm text-muted">Sign in to continue reading.</p></div>
    <Field id="email" label="Email" type="email" autoComplete="email" value={f.email} onChange={x => setF({ ...f, email: x.target.value })} error={e.email} />
    <Pw id="pw" label="Password" auto="current-password" value={f.pw} onChange={v => setF({ ...f, pw: v })} error={e.pw} />
    <div className="flex items-center justify-between text-sm"><label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 accent-[#536B55]" />Remember me</label><button type="button" className="text-accent underline-offset-2 hover:underline" onClick={() => toast('Password reset email would be sent here.')}>Forgot password?</button></div>
    <Btn type="submit" className="w-full">Sign in</Btn><p className="text-center text-sm text-muted">New to Folio? <Link to="/register" className="text-accent hover:underline">Create an account</Link></p></form>
}
export function RegisterPage() {
  const nav = useNavigate(); const { toast, setUser } = useApp(); const [f, setF] = useState({ name: '', email: '', pw: '', pw2: '', terms: false }); const [e, setE] = useState<Record<string, string>>({})
  const submit = (ev: FormEvent) => { ev.preventDefault(); const er: Record<string, string> = {}
    if (f.name.trim().length < 2) er.name = 'Enter your full name.'; if (!re.test(f.email)) er.email = 'Enter a valid email address, like name@company.com.'
    if (f.pw.length < 8) er.pw = 'Use at least 8 characters.'; else if (!/\d/.test(f.pw)) er.pw = 'Add at least one number.'
    if (f.pw2 !== f.pw) er.pw2 = 'Passwords don’t match.'; if (!f.terms) er.terms = 'Accept the terms to create your account.'; setE(er)
    if (!Object.keys(er).length) { setUser({ name: f.name.trim(), email: f.email }); toast('Account created'); nav('/dashboard') } }
  return <form onSubmit={submit} noValidate className="space-y-4"><div><h1 className="font-serif text-4xl">Create your account</h1><p className="mt-2 text-sm text-muted">Start with your first document in under a minute.</p></div>
    <Field id="name" label="Full name" autoComplete="name" value={f.name} onChange={x => setF({ ...f, name: x.target.value })} error={e.name} />
    <Field id="email" label="Email" type="email" autoComplete="email" value={f.email} onChange={x => setF({ ...f, email: x.target.value })} error={e.email} />
    <Pw id="pw" label="Password" auto="new-password" value={f.pw} onChange={v => setF({ ...f, pw: v })} error={e.pw} />
    <Pw id="pw2" label="Confirm password" auto="new-password" value={f.pw2} onChange={v => setF({ ...f, pw2: v })} error={e.pw2} />
    <div><label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={f.terms} onChange={x => setF({ ...f, terms: x.target.checked })} className="mt-0.5 h-4 w-4 accent-[#536B55]" />I agree to the terms and privacy policy.</label>{e.terms && <p className="mt-1.5 text-xs text-[#B4443A]">{e.terms}</p>}</div>
    <Btn type="submit" className="w-full">Create account</Btn><p className="text-center text-sm text-muted">Already have an account? <Link to="/login" className="text-accent hover:underline">Sign in</Link></p></form>
}
