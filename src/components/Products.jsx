import { PiggyBank, TrendingUp, HandCoins, Check } from 'lucide-react'
import { SectionTitle, Reveal } from './ui'

const items = [
  { icon: PiggyBank, title: 'Ahorros', text: 'Cuentas de ahorro a la vista y ahorro programado para cumplir tus metas paso a paso.', points: ['Ahorro a la vista', 'Ahorro programado', 'Ahorro infantil'], href: '#ahorro' },
  { icon: TrendingUp, title: 'Inversiones', text: 'Depósitos a plazo fijo con tasas competitivas y rendimientos seguros para tu dinero.', points: ['Plazo fijo de 30 a 720 días', 'Interés al vencimiento o mensual', 'Renovación automática'], href: '#ahorro', featured: true },
  { icon: HandCoins, title: 'Créditos', text: 'Microcrédito, consumo y emprendimiento con cuotas que se adaptan a tu realidad.', points: ['Microcrédito al 16,99%', 'Hasta $12.000 sin base', 'Método francés o alemán'], href: '#credito' },
]

export default function Products() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <SectionTitle eyebrow="Nuestros servicios" title="Todo lo que necesitas para" accent="crecer">
          Soluciones financieras de la economía popular y solidaria, cerca de ti en Pelileo.
        </SectionTitle>
        <div className="grid gap-5 md:grid-cols-3">
          {items.map(({ icon: Icon, title, text, points, href, featured }, i) => (
            <Reveal key={title} delay={i * 120}>
              <article className={`group h-full rounded-[2rem] p-7 transition hover:-translate-y-1 ${featured ? 'bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-2xl shadow-brand-500/30' : 'bg-white ring-1 ring-ink-100 shadow-sm hover:shadow-xl hover:shadow-ink-900/5'}`}>
                <div className={`grid h-14 w-14 place-items-center rounded-2xl ${featured ? 'bg-white/20' : 'bg-brand-50 text-brand-500'}`}><Icon size={28} /></div>
                <h3 className={`mt-6 text-2xl font-extrabold ${featured ? '' : 'text-ink-900'}`}>{title}</h3>
                <p className={`mt-2 ${featured ? 'text-white/85' : 'text-ink-500'}`}>{text}</p>
                <ul className="mt-5 space-y-2.5">
                  {points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm font-semibold">
                      <span className={`grid h-5 w-5 place-items-center rounded-full ${featured ? 'bg-white text-brand-600' : 'bg-brand-500 text-white'}`}><Check size={13} strokeWidth={3} /></span>{p}
                    </li>
                  ))}
                </ul>
                <a href={href} className={`mt-7 inline-flex rounded-full px-5 py-2.5 text-sm font-bold transition ${featured ? 'bg-white text-brand-600 hover:bg-brand-50' : 'bg-ink-900 text-white hover:bg-brand-500'}`}>Simular ahora</a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
