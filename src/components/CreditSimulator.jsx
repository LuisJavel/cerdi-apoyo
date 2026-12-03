import { useMemo, useState } from 'react'
import { Calculator, MessageCircle, ChevronDown, Info } from 'lucide-react'
import { amortizacionFrancesa, amortizacionAlemana, fmt, pct } from '../lib/finance'
import { SectionTitle, SliderField, Segmented, Stat, Reveal, EmptyResult } from './ui'
import { WHATSAPP } from './Contact'

// La tasa se asigna automáticamente según el monto
export const MONTO_MAX = 12000
const PRODUCTOS = [
  { value: 'consumo', label: 'Consumo', rango: 'Hasta $1.500', tasa: 18, desde: 0, hasta: 1500 },
  { value: 'micro', label: 'Microcrédito', rango: '$1.501 a $12.000', tasa: 16.99, desde: 1500.01, hasta: MONTO_MAX },
]
const productoPorMonto = (m) => (m > 0 ? PRODUCTOS.find((p) => m >= p.desde && m <= p.hasta) : null)

function BarChart({ filas }) {
  const max = Math.max(...filas.map((f) => f.cuota))
  const W = 600, H = 180, gap = filas.length > 40 ? 1 : 3
  const bw = (W - gap * (filas.length - 1)) / filas.length
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-40 md:h-48" preserveAspectRatio="none" role="img" aria-label="Composición de cada cuota">
      {filas.map((f, idx) => {
        const x = idx * (bw + gap)
        const hc = (f.capital / max) * (H - 8)
        const hi = (f.interes / max) * (H - 8)
        return (
          <g key={f.n}>
            <rect x={x} y={H - hc} width={bw} height={hc} rx={Math.min(3, bw / 2)} className="fill-brand-500" />
            <rect x={x} y={H - hc - hi} width={bw} height={Math.max(0, hi - 1)} rx={Math.min(3, bw / 2)} className="fill-ink-300" />
            <title>{`Cuota ${f.n}: capital ${fmt(f.capital)} · interés ${fmt(f.interes)}`}</title>
          </g>
        )
      })}
    </svg>
  )
}

export default function CreditSimulator() {
  // Todo empieza vacío: el usuario ingresa sus propios datos
  const [monto, setMonto] = useState('')
  const [plazo, setPlazo] = useState('')
  const [metodo, setMetodo] = useState('frances')
  const [verTabla, setVerTabla] = useState(false)

  const producto = productoPorMonto(Number(monto))
  const tasa = producto?.tasa ?? ''
  const valido = !!producto && Number(plazo) >= 1
  const fr = useMemo(() => valido ? amortizacionFrancesa(Number(monto), Number(tasa), Number(plazo)) : null, [valido, monto, tasa, plazo])
  const al = useMemo(() => valido ? amortizacionAlemana(Number(monto), Number(tasa), Number(plazo)) : null, [valido, monto, tasa, plazo])
  const r = metodo === 'frances' ? fr : al
  const ahorroAleman = valido ? fr.totalInteres - al.totalInteres : 0

  const mensaje = valido && encodeURIComponent(
    `Hola CrediApoyo 👋, quiero solicitar un ${producto?.label.toLowerCase()} de ${fmt(monto, 0)} a ${plazo} meses (tasa ${pct(tasa)}, método ${metodo === 'frances' ? 'francés' : 'alemán'}). Cuota estimada: ${fmt(r.primeraCuota)}.`
  )
  const filasVisibles = !valido ? [] : verTabla ? r.filas : r.filas.slice(0, 6)

  return (
    <section id="credito" className="py-16 md:py-24 bg-ink-50/60">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <SectionTitle eyebrow="Simulador de crédito" title="Calcula tu cuota en" accent="segundos">
          Compara el <strong>Método Francés</strong> (cuota fija) y el <strong>Método Alemán</strong> (abono a capital fijo y cuota decreciente).
        </SectionTitle>

        <Reveal className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Parámetros */}
          <div className="rounded-[2rem] bg-white p-6 md:p-8 shadow-xl shadow-ink-900/5 ring-1 ring-ink-100 space-y-7">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-500 text-white"><Calculator size={22} /></span>
              <div>
                <h3 className="font-extrabold text-ink-900 text-lg">Datos del crédito</h3>
                <p className="text-xs text-ink-400">Ajusta los valores a tu necesidad</p>
              </div>
            </div>
            <SliderField label="Monto" prefix="$" value={monto} onChange={setMonto} min={100} max={MONTO_MAX} step={50} hint="Máximo $12.000" />
            <div>
              <p className="text-sm font-semibold text-ink-700 mb-2">Tipo de crédito y tasa <span className="font-medium text-ink-400">(automático según el monto)</span></p>
              <div className="grid grid-cols-2 gap-2">
                {PRODUCTOS.map((p) => {
                  const on = producto?.value === p.value
                  return (
                    <div key={p.value} className={`rounded-2xl p-3 transition ring-2 ${on ? 'bg-brand-50 ring-brand-500' : 'bg-ink-50 ring-transparent'}`}>
                      <p className={`text-sm font-bold ${on ? 'text-brand-600' : 'text-ink-700'}`}>{p.label}</p>
                      <p className="text-xl font-extrabold text-ink-900">{pct(p.tasa)}</p>
                      <p className="text-[11px] font-medium text-ink-400">{p.rango}</p>
                    </div>
                  )
                })}
              </div>
            </div>
            <SliderField label="Plazo" suffix="meses" value={plazo} onChange={(v) => setPlazo(v === '' ? '' : Math.round(v))} min={3} max={72} step={1} />
            <div>
              <p className="text-sm font-semibold text-ink-700 mb-2">Método de amortización</p>
              <Segmented value={metodo} onChange={setMetodo} options={[
                { value: 'frances', label: 'Francés', sub: 'Cuota fija' },
                { value: 'aleman', label: 'Alemán', sub: 'Cuota decreciente' },
              ]} />
            </div>
          </div>

          {/* Resultados */}
          {!valido ? (
            <EmptyResult icon={Calculator} title="Tu simulación aparecerá aquí"
              text="Ingresa el monto y el plazo. La tasa se asigna sola: 18 % hasta $1.500 (consumo) y 16,99 % de $1.501 a $12.000 (microcrédito)." />
          ) : (
          <div className="rounded-[2rem] bg-white p-6 md:p-8 shadow-xl shadow-ink-900/5 ring-1 ring-ink-100">
            <div className="grid grid-cols-2 gap-3">
              <Stat highlight label={metodo === 'frances' ? 'Cuota mensual fija' : 'Primera cuota'} value={fmt(r.primeraCuota)} />
              <Stat label={metodo === 'frances' ? 'Número de cuotas' : 'Última cuota'} value={metodo === 'frances' ? plazo : fmt(r.ultimaCuota)} />
              <Stat label="Total intereses" value={fmt(r.totalInteres)} />
              <Stat label="Total a pagar" value={fmt(r.totalPagado)} />
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-bold text-ink-900">Composición de cada cuota</p>
                <div className="flex gap-3 text-xs font-semibold text-ink-500">
                  <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-brand-500" />Capital</span>
                  <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-ink-300" />Interés</span>
                </div>
              </div>
              <BarChart filas={r.filas} />
            </div>

            {/* Comparativo */}
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {[['Francés', fr, 'frances'], ['Alemán', al, 'aleman']].map(([n, x, k]) => (
                <button key={k} onClick={() => setMetodo(k)} className={`rounded-2xl p-4 text-left transition ring-2 ${metodo === k ? 'ring-brand-500 bg-brand-50' : 'ring-transparent bg-ink-50 hover:ring-ink-100'}`}>
                  <p className="font-bold text-ink-900">{n}</p>
                  <p className="text-ink-500 text-xs mt-1">Intereses: <b className="text-ink-900">{fmt(x.totalInteres)}</b></p>
                  <p className="text-ink-500 text-xs">Cuota: <b className="text-ink-900">{k === 'frances' ? fmt(x.primeraCuota) : `${fmt(x.primeraCuota, 0)} → ${fmt(x.ultimaCuota, 0)}`}</b></p>
                </button>
              ))}
            </div>
            <p className="mt-3 flex gap-2 text-xs text-ink-500">
              <Info size={15} className="shrink-0 text-brand-500" />
              <span>Con el método alemán pagas <b className="text-ink-900">{fmt(ahorroAleman)}</b> menos en intereses, pero las primeras cuotas son más altas.</span>
            </p>

            <a href={`${WHATSAPP}?text=${mensaje}`} target="_blank" rel="noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-4 py-4 text-center text-sm sm:text-base font-bold text-white shadow-xl shadow-brand-500/30 transition hover:bg-brand-600">
              <MessageCircle size={20} /> Solicitar este crédito por WhatsApp
            </a>
          </div>
          )}
        </Reveal>

        {/* Tabla de amortización */}
        {valido && <Reveal className="mt-6 rounded-[2rem] bg-white p-4 md:p-8 shadow-xl shadow-ink-900/5 ring-1 ring-ink-100">
          <div className="flex flex-wrap items-center justify-between gap-2 px-2 mb-4">
            <h3 className="font-extrabold text-ink-900 text-lg">Tabla de amortización · Método {metodo === 'frances' ? 'Francés' : 'Alemán'}</h3>
            <span className="text-xs font-semibold text-ink-400">{producto?.label} · {fmt(Number(monto), 0)} · {plazo} meses · {pct(tasa)} anual</span>
          </div>
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full min-w-[520px] text-sm tabular-nums">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-ink-400">
                  <th className="px-3 py-3">N°</th><th className="px-3 py-3 text-right">Cuota</th><th className="px-3 py-3 text-right">Interés</th><th className="px-3 py-3 text-right">Capital</th><th className="px-3 py-3 text-right">Saldo</th>
                </tr>
              </thead>
              <tbody>
                {filasVisibles.map((f) => (
                  <tr key={f.n} className="border-t border-ink-100 odd:bg-ink-50/50">
                    <td className="px-3 py-2.5 font-bold text-ink-900">{f.n}</td>
                    <td className="px-3 py-2.5 text-right font-semibold text-ink-900">{fmt(f.cuota)}</td>
                    <td className="px-3 py-2.5 text-right text-ink-500">{fmt(f.interes)}</td>
                    <td className="px-3 py-2.5 text-right text-brand-600 font-semibold">{fmt(f.capital)}</td>
                    <td className="px-3 py-2.5 text-right text-ink-700">{fmt(f.saldo)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-ink-900/10 font-extrabold text-ink-900">
                  <td className="px-3 py-3">Total</td><td className="px-3 py-3 text-right">{fmt(r.totalPagado)}</td><td className="px-3 py-3 text-right">{fmt(r.totalInteres)}</td><td className="px-3 py-3 text-right">{fmt(Number(monto))}</td><td />
                </tr>
              </tfoot>
            </table>
          </div>
          {r.filas.length > 6 && (
            <button onClick={() => setVerTabla((v) => !v)} className="mx-auto mt-4 flex items-center gap-1.5 rounded-full bg-ink-50 px-5 py-2.5 text-sm font-bold text-ink-700 hover:bg-brand-50 hover:text-brand-600">
              {verTabla ? 'Ver menos' : `Ver las ${r.filas.length} cuotas`} <ChevronDown size={16} className={`transition ${verTabla ? 'rotate-180' : ''}`} />
            </button>
          )}
          <p className="mt-4 px-2 text-xs text-ink-400">* Valores referenciales calculados con tasa nominal anual. No incluyen seguro de desgravamen, contribuciones ni otros cargos. La aprobación está sujeta a análisis crediticio.</p>
        </Reveal>}
      </div>
    </section>
  )
}
