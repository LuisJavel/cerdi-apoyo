import c1 from '../assets/camp-microcredito.webp'
import c2 from '../assets/camp-legal.webp'
import c3 from '../assets/camp-semana.webp'
import { SectionTitle, Reveal } from './ui'

const items = [
  { img: c1, t: 'Microcrédito al 16,99%' },
  { img: c2, t: 'Legalmente regulados' },
  { img: c3, t: '¡Que esta semana todo sea posible!' },
]

export default function Campaigns() {
  return (
    <section className="py-16 md:py-20 bg-ink-50/60">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <SectionTitle eyebrow="Novedades" title="Lo último de" accent="CrediApoyo" />
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 no-scrollbar md:mx-0 md:grid md:grid-cols-3 md:px-0 md:overflow-visible">
          {items.map(({ img, t }, i) => (
            <Reveal key={t} delay={i * 100} className="w-[78%] shrink-0 snap-center md:w-auto">
              <figure className="group overflow-hidden rounded-[2rem] bg-white shadow-lg shadow-ink-900/5 ring-1 ring-ink-100">
                <div className="overflow-hidden"><img src={img} alt={t} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" /></div>
                <figcaption className="p-4 font-bold text-ink-900">{t}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
