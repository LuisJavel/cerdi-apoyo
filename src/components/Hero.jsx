import { ArrowRight, BadgeCheck, Calculator, Sparkles } from 'lucide-react'
import heroImg from '../assets/hero-mujer.webp'

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pt-28 md:pt-36 pb-16 md:pb-24">
      {/* decoración */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-brand-200/50 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -left-40 h-80 w-80 rounded-full bg-brand-100 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-6 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-ink-700 shadow-sm ring-1 ring-ink-100">
            <BadgeCheck size={16} className="text-brand-500" /> Regulada por la SEPS
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-ink-900">
            Solicita tu <span className="italic text-brand-500">microcrédito</span><br />
            al <span className="relative inline-block">
              <span className="relative z-10">16,99%</span>
              <span className="absolute inset-x-0 bottom-1 h-3 md:h-4 -z-0 rounded bg-brand-200" />
            </span>
          </h1>
          <p className="mt-3 font-script text-3xl md:text-4xl text-ink-500">Somos el pilar de tus decisiones</p>
          <p className="mt-5 max-w-lg text-lg text-ink-500">
            Hasta <strong className="text-ink-900">$12.000</strong> <em>sin base</em>. Ahorros, inversiones y créditos pensados para tu familia y tu negocio.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href="#credito" className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-4 font-bold text-white shadow-xl shadow-brand-500/35 transition hover:bg-brand-600 hover:-translate-y-0.5">
              <Calculator size={20} /> Simular mi crédito
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </a>
            <a href="#ahorro" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-ink-900 ring-1 ring-ink-100 shadow-sm transition hover:ring-brand-300">
              Proyectar mi inversión
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            {[['16,99%', 'Tasa microcrédito'], ['$12K', 'Monto máximo'], ['Sin base', 'Requisito de ahorro']].map(([v, l]) => (
              <div key={l}>
                <dt className="text-2xl md:text-3xl font-extrabold text-ink-900">{v}</dt>
                <dd className="text-xs md:text-sm text-ink-400 font-medium">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none animate-fade-up" style={{ animationDelay: '150ms' }}>
          <div className="absolute inset-4 rotate-3 rounded-[2.5rem] bg-gradient-to-br from-brand-400 to-brand-600" />
          <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-100 shadow-2xl shadow-brand-700/20">
            <img src={heroImg} alt="Socia de CrediApoyo con su microcrédito" className="aspect-square w-full object-cover" />
          </div>
          {/* tarjetas flotantes */}
          <div className="absolute -left-3 md:-left-8 bottom-10 animate-float rounded-2xl bg-white p-4 shadow-xl shadow-ink-900/10 ring-1 ring-ink-100">
            <p className="text-xs font-semibold text-ink-400">Crédito aprobado</p>
            <p className="text-2xl font-extrabold text-ink-900">$ 12.000</p>
            <div className="mt-2 h-1.5 w-32 rounded-full bg-ink-100"><div className="h-full w-4/5 rounded-full bg-brand-500" /></div>
          </div>
          <div className="absolute -right-2 md:-right-6 top-8 animate-float rounded-2xl bg-ink-900 px-4 py-3 text-white shadow-xl" style={{ animationDelay: '1.5s' }}>
            <p className="flex items-center gap-1.5 text-sm font-bold"><Sparkles size={16} className="text-brand-400" /> ¡Solicítalo YA!</p>
          </div>
        </div>
      </div>
    </section>
  )
}
