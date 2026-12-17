export const fmtSize = (b: number) => b >= 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`
export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
export const timeAgo = (iso: string) => {
  const h = (Date.now() - new Date(iso).getTime()) / 36e5
  if (h < 1) return 'Just now'; if (h < 24) return `${Math.floor(h)}h ago`
  const d = Math.floor(h / 24); return d === 1 ? 'Yesterday' : d < 14 ? `${d} days ago` : fmtDate(iso)
}
export const dayGroup = (iso: string) => { const d = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5); return d < 1 ? 'Today' : d < 2 ? 'Yesterday' : d < 8 ? 'Earlier this week' : 'Earlier' }
