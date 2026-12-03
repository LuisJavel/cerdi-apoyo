// Utilidades financieras de los simuladores (valores referenciales).

export const fmt = (n, d = 2) =>
  new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD', minimumFractionDigits: d, maximumFractionDigits: d }).format(n || 0)

export const pct = (n) => `${Number(n).toLocaleString('es-EC', { maximumFractionDigits: 2 })}%`

/** Método Francés: cuota fija. Tasa nominal anual en %, plazo en meses. */
export function amortizacionFrancesa(monto, tasaAnual, meses) {
  const i = tasaAnual / 100 / 12
  const cuota = i === 0 ? monto / meses : (monto * i) / (1 - Math.pow(1 + i, -meses))
  let saldo = monto
  const filas = []
  for (let n = 1; n <= meses; n++) {
    const interes = saldo * i
    let capital = cuota - interes
    if (n === meses) capital = saldo
    saldo = Math.max(0, saldo - capital)
    filas.push({ n, cuota: capital + interes, interes, capital, saldo })
  }
  return resumen(filas)
}

/** Método Alemán: abono a capital fijo, cuota decreciente. */
export function amortizacionAlemana(monto, tasaAnual, meses) {
  const i = tasaAnual / 100 / 12
  const capital = monto / meses
  let saldo = monto
  const filas = []
  for (let n = 1; n <= meses; n++) {
    const interes = saldo * i
    saldo = Math.max(0, saldo - capital)
    filas.push({ n, cuota: capital + interes, interes, capital, saldo })
  }
  return resumen(filas)
}

function resumen(filas) {
  const totalInteres = filas.reduce((a, f) => a + f.interes, 0)
  const totalPagado = filas.reduce((a, f) => a + f.cuota, 0)
  return { filas, totalInteres, totalPagado, primeraCuota: filas[0]?.cuota ?? 0, ultimaCuota: filas.at(-1)?.cuota ?? 0 }
}

/** Depósito a plazo fijo: interés simple, base 360 días (uso común en Ecuador). */
export function plazoFijo(monto, tasaAnual, dias, retencion = 0) {
  const interesBruto = (monto * (tasaAnual / 100) * dias) / 360
  const valorRetencion = interesBruto * (retencion / 100)
  const interesNeto = interesBruto - valorRetencion
  // proyección mensual (cada 30 días) para el gráfico
  const puntos = []
  const pasos = Math.max(1, Math.round(dias / 30))
  for (let k = 0; k <= pasos; k++) {
    const d = Math.min(dias, k * 30)
    const int = (monto * (tasaAnual / 100) * d) / 360
    puntos.push({ label: `${d}d`, aportado: monto, total: monto + int * (1 - retencion / 100) })
  }
  return { interesBruto, valorRetencion, interesNeto, total: monto + interesNeto, puntos }
}

/** Ahorro programado: depósito inicial + aportes mensuales, capitalización mensual. */
export function ahorroProgramado(inicial, aporte, tasaAnual, meses) {
  const i = tasaAnual / 100 / 12
  let saldo = inicial
  let aportado = inicial
  const puntos = [{ label: 'Mes 0', aportado, total: saldo }]
  for (let m = 1; m <= meses; m++) {
    saldo = saldo * (1 + i) + aporte
    aportado += aporte
    puntos.push({ label: `Mes ${m}`, aportado, total: saldo })
  }
  return { total: saldo, aportado, rendimiento: saldo - aportado, puntos }
}
