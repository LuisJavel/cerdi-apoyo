import { useMemo, useState } from 'react'
import { PiggyBank, TrendingUp, MessageCircle } from 'lucide-react'
import { plazoFijo, ahorroProgramado, fmt, pct } from '../lib/finance'
import { SectionTitle, SliderField, Segmented, Stat, Reveal, EmptyResult } from './ui'
import { WHATSAPP } from './Contact'

// Tasas referenciales por plazo (editables por la institución)
const TASAS_PLAZO = [
  { dias: 30, tasa: 5.5 }, { dias: 60, tasa: 6.0 }, { dias: 90, tasa: 6.75 },
  { dias: 180, tasa: 7.75 }, { dias: 360, tasa: 9.0 }, { dias: 720, tasa: 10.0 },
]
const tasaParaDias = (d) => [...TASAS_PLAZO].reverse().find((t) => d >= t.dias)?.tasa ?? TASAS_PLAZO[0].tasa

function AreaChart({ puntos, zoom = false }) {
  const W = 600, H = 200, pad = 6
  const top = Math.max(...puntos.map((p) => p.total))
  const base = zoom ? Math.min(...puntos.map((p) => p.aportado)) : 0
  const min = zoom ? base - (top - base) * 0.6 : 0
  const max = top + (top - min) * 0.05
  const x = (i) => pad + (i / Math.max(1, puntos.length - 1)) * (W - pad * 2)
  const y = (v) => H - ((v - min) / (max - min)) * (H - pad)
  const line = (k) => puntos.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p[k])}`).join(' ')
  const area = (k) => `${line(k)} L${x(puntos.length - 1)},${H} L${x(0)},${H} Z`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-44 md:h-52" preserveAspectRatio="none" role="img" aria-label="Crecimiento proyectado">
      <defs>
        <linearGradient id="gTotal" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--color-brand-500)" stopOpacity=".45" />
          <stop offset="100%" stopColor="var(--color-brand-500)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} className="stroke-white/10" strokeDasharray="4 6" />)}
      <path d={area('total')} fill="url(#gTotal)" />
      <path d={area('aportado')} className="fill-white/10" />
      <path d={line('aportado')} fill="none" className="stroke-white/40" strokeWidth="2" strokeDasharray="6 5" vectorEffect="non-scaling-stroke" />
      <path d={line('total')} fill="none" className="stroke-brand-500" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  )
}

export default function SavingsSimulator() {
  const [modo, setModo] = useState('plazo')
  // plazo fijo
  // Todo empieza vacío: el usuario ingresa sus propios datos
  const [montoPF, setMontoPF] = useState('')
  const [dias, setDias] = useState('')
  const [tasaPF, setTasaPF] = useState('')
  const [retencion, setRetencion] = useState(false)
  // ahorro programado
  const [inicial, setInicial] = useState('')
  const [aporte, setAporte] = useState('')
  const [meses, setMeses] = useState('')
  const [tasaAP, setTasaAP] = useState('')

  const validoPF = Number(montoPF) > 0 && Number(dias) >= 1 && tasaPF !== ''
  const validoAP = (Number(aporte) > 0 || Number(inicial) > 0) && Number(meses) >= 1 && tasaAP !== ''
  const pf = useMemo(() => validoPF ? plazoFijo(Number(montoPF), Number(tasaPF), Number(dias), retencion ? 2 : 0) : null, [validoPF, montoPF, tasaPF, dias, retencion])
  const ap = useMemo(() => validoAP ? ahorroProgramado(Number(inicial) || 0, Number(aporte) || 0, Number(tasaAP), Number(meses)) : null, [validoAP, inicial, aporte, tasaAP, meses])

  // Al elegir un plazo se sugiere la tasa referencial (el usuario puede cambiarla)
  const cambiarDias = (d) => { setDias(d); if (d !== '' && d >= 30) setTasaPF(tasaParaDias(d)) }
  const esPF = modo === 'plazo'
  const valido = esPF ? validoPF : validoAP
  const puntos = !valido ? [] : esPF ? pf.puntos : ap.puntos
  const mensaje = valido && encodeURIComponent(esPF
    ? `Hola CrediApoyo 👋, me interesa un depósito a plazo fijo de ${fmt(montoPF, 0)} a ${dias} días (tasa ${pct(tasaPF)}).`
    : `Hola CrediApoyo 👋, quiero abrir un ahorro programado: ${fmt(aporte, 0)} mensuales durante ${meses} meses.`)

  return (
    <section id="ahorro" className="relative py-16 md:py-24 overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-brand-100 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-6">
        <SectionTitle eyebrow="Ahorro e inversiones" title="Haz crecer tu dinero" accent="con confianza">
          Proyecta el rendimiento de tu depósito a plazo fijo o de tu ahorro programado según el monto y el tiempo.
        </SectionTitle>

        <Reveal className="mx-auto max-w-md mb-8">
          <Segmented value={modo} onChange={setModo} options={[
            { value: 'plazo', label: 'Plazo fijo', sub: 'Inversión' },
            { value: 'programado', label: 'Ahorro programado', sub: 'Aportes mensuales' },
          ]} />
        </Reveal>

        <Reveal className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] bg-white p-6 md:p-8 shadow-xl shadow-ink-900/5 ring-1 ring-ink-100 space-y-7">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink-900 text-white">{esPF ? <TrendingUp size={22} /> : <PiggyBank size={22} />}</span>
              <div>
                <h3 className="font-extrabold text-ink-900 text-lg">{esPF ? 'Depósito a plazo fijo' : 'Ahorro programado'}</h3>
                <p className="text-xs text-ink-400">{esPF ? 'Interés simple, base 360 días' : 'Capitalización mensual'}</p>
              </div>
            </div>

            {esPF ? (
              <>
                <SliderField label="Monto a invertir" prefix="$" value={montoPF} onChange={setMontoPF} min={100} max={100000} step={100} />
                <div>
                  <SliderField label="Plazo" suffix="días" value={dias} onChange={(v) => cambiarDias(v === '' ? '' : Math.round(v))} min={30} max={720} step={1} />
                  <div className="mt-3 flex flex-wrap gap-2">
                    {TASAS_PLAZO.map((t) => (
                      <button key={t.dias} onClick={() => cambiarDias(t.dias)}
                        className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${dias === t.dias ? 'bg-brand-500 text-white' : 'bg-ink-50 text-ink-500 hover:bg-brand-50 hover:text-brand-600'}`}>
                        {t.dias} d · {pct(t.tasa)}
                      </button>
                    ))}
                  </div>
                </div>
                <SliderField label="Tasa de interés anual" suffix="%" value={tasaPF} onChange={setTasaPF} min={1} max={15} step={0.05} hint="Tasa referencial según plazo; puedes ajustarla." />
                <label className="flex items-center justify-between gap-3 rounded-2xl bg-ink-50 p-4 cursor-pointer">
                  <span className="text-sm font-semibold text-ink-700">Aplicar retención en la fuente (2%)</span>
                  <input type="checkbox" checked={retencion} onChange={(e) => setRetencion(e.target.checked)} className="peer sr-only" />
                  <span className="relative h-7 w-12 rounded-full bg-ink-300 transition peer-checked:bg-brand-500 after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
                </label>
              </>
            ) : (
              <>
                <SliderField label="Depósito inicial" prefix="$" value={inicial} onChange={setInicial} min={0} max={10000} step={50} />
                <SliderField label="Aporte mensual" prefix="$" value={aporte} onChange={setAporte} min={10} max={2000} step={10} />
                <SliderField label="Tiempo" suffix="meses" value={meses} onChange={(v) => setMeses(v === '' ? '' : Math.round(v))} min={6} max={120} step={1} />
                <SliderField label="Tasa de interés anual" suffix="%" value={tasaAP} onChange={setTasaAP} min={1} max={12} step={0.05} />
              </>
            )}
          </div>

          {!valido ? (
            <EmptyResult dark icon={esPF ? TrendingUp : PiggyBank} title="Tu proyección aparecerá aquí"
              text={esPF ? 'Ingresa el monto, el plazo y la tasa para ver cuánto recibirás al vencimiento.' : 'Ingresa tu aporte mensual, el tiempo y la tasa para ver cuánto tendrás.'} />
          ) : (
          <div className="rounded-[2rem] bg-ink-900 p-6 md:p-8 text-white shadow-2xl shadow-ink-900/20">
            <p className="text-sm font-semibold text-white/60">{esPF ? `Recibirás al vencimiento (${dias} días)` : `Tendrás en ${meses} meses`}</p>
            <p className="mt-1 text-4xl md:text-5xl font-extrabold tabular-nums text-brand-400">{fmt(esPF ? pf.total : ap.total)}</p>

            <div className="mt-6 grid grid-cols-2 gap-3 [&>div]:bg-white/5 [&>div]:ring-white/10 [&_p:first-child]:text-white/50 [&_p:last-child]:text-white">
              {esPF ? (
                <>
                  <Stat label="Capital invertido" value={fmt(Number(montoPF))} />
                  <Stat label="Interés ganado" value={fmt(pf.interesNeto)} />
                  <Stat label="Interés mensual aprox." value={fmt(pf.interesNeto / Math.max(1, dias / 30))} />
                  <Stat label={retencion ? 'Retención (2%)' : 'Rentabilidad'} value={retencion ? fmt(pf.valorRetencion) : pct((pf.interesNeto / montoPF) * 100)} />
                </>
              ) : (
                <>
                  <Stat label="Total aportado" value={fmt(ap.aportado)} />
                  <Stat label="Rendimiento" value={fmt(ap.rendimiento)} />
                  <Stat label="Aportes" value={`${meses} × ${fmt(Number(aporte) || 0, 0)}`} />
                  <Stat label="Ganancia sobre aportes" value={pct((ap.rendimiento / Math.max(1, ap.aportado)) * 100)} />
                </>
              )}
            </div>

            <div className="mt-6 rounded-2xl bg-white/[0.03] p-3 ring-1 ring-white/10">
              <div className="flex justify-end gap-3 text-xs font-semibold text-white/60 mb-1 px-1">
                <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-brand-500" />Saldo proyectado</span>
                <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-ink-300" />{esPF ? 'Capital' : 'Aportado'}</span>
              </div>
              <AreaChart puntos={puntos} zoom={esPF} />
              <div className="flex justify-between px-1 text-[11px] text-white/40"><span>{puntos[0].label}</span><span>{puntos.at(-1).label}</span></div>
            </div>

            <a href={`${WHATSAPP}?text=${mensaje}`} target="_blank" rel="noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 py-4 font-bold text-white transition hover:bg-brand-600">
              <MessageCircle size={20} /> {esPF ? 'Quiero invertir' : 'Quiero empezar a ahorrar'}
            </a>
            <p className="mt-3 text-[11px] text-white/40">* Proyección referencial. Las tasas vigentes pueden variar; consulta con un asesor.</p>
          </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
