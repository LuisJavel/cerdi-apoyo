import { useEffect, useState } from 'react'
import { Menu, X, Home, Calculator, PiggyBank, ShieldCheck, Phone } from 'lucide-react'
import logo from '../assets/logo.png'

export const LINKS = [
  { href: '#inicio', label: 'Inicio', icon: Home },
  { href: '#credito', label: 'Crédito', icon: Calculator },
  { href: '#ahorro', label: 'Ahorro e Inversión', short: 'Ahorro', icon: PiggyBank },
  { href: '#confianza', label: 'Confianza', icon: ShieldCheck },
  { href: '#contacto', label: 'Contacto', icon: Phone },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#inicio')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    LINKS.forEach((l) => { const el = document.querySelector(l.href); el && io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  return (
    <>
      {/* Menú flotante superior */}
      <header className="fixed inset-x-0 top-0 z-50 px-3 md:px-6 pt-3 md:pt-4">
        <nav className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/60 px-3 md:px-4 transition-all duration-300 ${scrolled ? 'bg-white/85 py-2 shadow-xl shadow-ink-900/10 backdrop-blur-xl' : 'bg-white/60 py-2.5 backdrop-blur-md'}`}>
          <a href="#inicio" className="flex items-center pl-2">
            <img src={logo} alt="CrediApoyo Institución Financiera" className="h-9 md:h-11 w-auto" />
          </a>
          <ul className="hidden lg:flex items-center gap-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active === l.href ? 'bg-brand-50 text-brand-600' : 'text-ink-500 hover:text-ink-900'}`}>{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href="#credito" className="hidden sm:inline-flex rounded-full bg-brand-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600 hover:-translate-y-0.5">
              Solicítalo YA
            </a>
            <button onClick={() => setOpen((o) => !o)} aria-label="Abrir menú" className="lg:hidden grid h-11 w-11 place-items-center rounded-full bg-ink-900 text-white">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
        {/* Panel móvil */}
        <div className={`lg:hidden mx-auto max-w-6xl overflow-hidden transition-all duration-300 ${open ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
          <ul className="rounded-3xl bg-white/95 p-3 shadow-2xl shadow-ink-900/15 backdrop-blur-xl border border-ink-100">
            {LINKS.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-semibold ${active === href ? 'bg-brand-50 text-brand-600' : 'text-ink-700'}`}>
                  <Icon size={18} /> {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

    </>
  )
}
