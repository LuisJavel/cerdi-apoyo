import { useEffect, useRef, useState } from 'react'

export function SectionTitle({ eyebrow, title, accent, children, light = false, center = true }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''} mb-10 md:mb-14`}>
      {eyebrow && (
        <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] ${light ? 'bg-white/15 text-white' : 'bg-brand-50 text-brand-600'}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-white' : 'bg-brand-500'}`} />
          {eyebrow}
        </span>
      )}
      <h2 className={`mt-4 text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.1] ${light ? 'text-white' : 'text-ink-900'}`}>
        {title} {accent && <span className={`font-script font-bold ${light ? 'text-white' : 'text-brand-500'}`}>{accent}</span>}
      </h2>
      {children && <p className={`mt-4 text-base md:text-lg ${light ? 'text-white/85' : 'text-ink-500'}`}>{children}</p>}
    </div>
  )
}

/** Campo numérico + slider sincronizados */
export function SliderField({ label, value, onChange, min, max, step = 1, prefix, suffix, hint }) {
  const vacio = value === '' || value == null
  const p = vacio ? 0 : ((value - min) / (max - min)) * 100
  return (
    <label className="block">
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="text-sm font-semibold text-ink-700">{label}</span>
        <div className="flex items-center rounded-xl bg-ink-50 ring-1 ring-ink-100 focus-within:ring-2 focus-within:ring-brand-400 px-3 py-1.5">
          {prefix && <span className="text-ink-400 font-semibold mr-1">{prefix}</span>}
          <input
            type="number" inputMode="decimal" value={vacio ? '' : value} min={min} max={max} step={step} placeholder="0"
            onChange={(e) => onChange(e.target.value === '' ? '' : Math.min(max, Math.max(0, Number(e.target.value))))}
            className="w-24 bg-transparent text-right font-bold text-ink-900 placeholder:text-ink-300 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
          />
          {suffix && <span className="text-ink-400 font-semibold ml-1">{suffix}</span>}
        </div>
      </div>
      <input type="range" min={min} max={max} step={step} value={vacio ? min : Math.max(min, value)}
        style={{ '--p': `${Math.max(0, Math.min(100, p))}%` }}
        onChange={(e) => onChange(Number(e.target.value))} />
      {hint && <p className="mt-1.5 text-xs text-ink-400">{hint}</p>}
    </label>
  )
}

export function Segmented({ options, value, onChange }) {
  return (
    <div className="grid rounded-2xl bg-ink-50 p-1.5 ring-1 ring-ink-100" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0,1fr))` }}>
      {options.map((o) => (
        <button key={o.value} type="button" onClick={() => onChange(o.value)}
          className={`rounded-xl px-3 py-2.5 text-sm font-bold transition-all ${value === o.value ? 'bg-white text-brand-600 shadow-md shadow-ink-900/5' : 'text-ink-500 hover:text-ink-900'}`}>
          {o.label}
          {o.sub && <span className="block text-[11px] font-medium text-ink-400">{o.sub}</span>}
        </button>
      ))}
    </div>
  )
}

export function Stat({ label, value, highlight }) {
  return (
    <div className={`rounded-2xl p-4 ${highlight ? 'bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/30' : 'bg-ink-50 ring-1 ring-ink-100'}`}>
      <p className={`text-xs font-semibold uppercase tracking-wider ${highlight ? 'text-white/80' : 'text-ink-400'}`}>{label}</p>
      <p className={`mt-1 text-xl md:text-2xl font-extrabold tabular-nums ${highlight ? 'text-white' : 'text-ink-900'}`}>{value}</p>
    </div>
  )
}

/** Aparece al hacer scroll */
export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setShow(true), io.disconnect()), { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} style={{ animationDelay: `${delay}ms` }} className={`${show ? 'animate-fade-up' : 'opacity-0'} ${className}`}>
      {children}
    </div>
  )
}

/** Estado vacío de los simuladores */
export function EmptyResult({ icon: Icon, title, text, dark = false }) {
  return (
    <div className={`flex h-full min-h-[22rem] flex-col items-center justify-center rounded-[2rem] p-8 text-center ${dark ? 'bg-ink-900 text-white shadow-2xl shadow-ink-900/20' : 'bg-white ring-1 ring-ink-100 shadow-xl shadow-ink-900/5'}`}>
      <span className={`grid h-16 w-16 place-items-center rounded-3xl ${dark ? 'bg-white/10 text-brand-400' : 'bg-brand-50 text-brand-500'}`}><Icon size={30} /></span>
      <p className={`mt-5 text-xl font-extrabold ${dark ? 'text-white' : 'text-ink-900'}`}>{title}</p>
      <p className={`mt-2 max-w-xs text-sm ${dark ? 'text-white/60' : 'text-ink-500'}`}>{text}</p>
    </div>
  )
}
