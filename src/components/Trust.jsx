import { ShieldCheck, Landmark, FileCheck2, Users } from 'lucide-react'
import asesora from '../assets/asesora.webp'
import socio from '../assets/socio.webp'
import { Reveal } from './ui'

const puntos = [
  { icon: Landmark, t: 'Regulada por la SEPS', d: 'Constituida y regulada por la Superintendencia de Economía Popular y Solidaria.' },
  { icon: FileCheck2, t: 'Resolución vigente', d: 'SEPS-IGS-INSEPS-CO-CCCA-2026-00071, en cumplimiento de la normativa.' },
  { icon: ShieldCheck, t: 'Cumplimiento UAFE', d: 'Prevención de lavado de activos bajo los lineamientos de la UAFE.' },
  { icon: Users, t: 'Cerca de tu comunidad', d: 'Atención personalizada en Pelileo, en tu idioma y a tu ritmo.' },
]

export default function Trust() {
  return (
    <section id="confianza" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-500 via-brand-500 to-brand-600 p-7 md:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border-[40px] border-white/10" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <span className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white">CrediApoyo está legalmente</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight text-white">
                ¡Sembramos <span className="font-script">confianza</span>,<br /> construimos futuro!
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {puntos.map(({ icon: Icon, t, d }) => (
                  <div key={t} className="rounded-2xl bg-white/12 p-5 ring-1 ring-white/20 backdrop-blur-sm">
                    <Icon className="text-white" size={26} />
                    <p className="mt-3 font-extrabold text-white">{t}</p>
                    <p className="mt-1 text-sm text-white/80">{d}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={150} className="relative mx-auto flex max-w-sm items-end">
              <img src={asesora} alt="Asesora de CrediApoyo" className="relative z-10 w-2/3 rounded-[2rem] object-cover shadow-2xl" />
              <img src={socio} alt="Socio de CrediApoyo" className="-ml-12 mb-6 w-1/2 rounded-[2rem] object-cover shadow-2xl ring-4 ring-white/30" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
