export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { bg:'var(--bg)', surface:'var(--surface)', ink:'var(--ink)', muted:'var(--muted)', accent:'var(--accent)', 'accent-soft':'var(--accent-soft)', clay:'var(--clay)', line:'var(--line)', side:'#20251F' },
    fontFamily: { serif:['"DM Serif Display"','Georgia','serif'], sans:['"DM Sans"','system-ui','sans-serif'] },
    boxShadow: { soft:'0 1px 2px rgba(32,35,31,.05), 0 8px 24px -12px rgba(32,35,31,.18)', lift:'0 2px 4px rgba(32,35,31,.06), 0 24px 48px -20px rgba(32,35,31,.3)' }
  } }, plugins: []
}
