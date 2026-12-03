import { MapPin, MessageCircle, Clock, Share2 } from 'lucide-react'
import logo from '../assets/logo.png'
import { Reveal } from './ui'

export const WHATSAPP = 'https://wa.me/593980866972'

function Facebook({ size = 18 }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}><path d="M13.5 21v-7.5h2.5l.4-3H13.5V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.46A21 21 0 0 0 14.27 4.3C11.96 4.3 10.5 5.7 10.5 8.3v2.2H8v3h2.5V21h3Z"/></svg>
}

function TikTokIcon(props) {
  return <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...props}><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.6c.27 0 .53.04.77.12V9.77a5.68 5.68 0 1 0 4.91 5.63V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"/></svg>
}

export default function Contact() {
  return (
    <>
      <section id="contacto" className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <Reveal className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-ink-900 p-8 md:p-10 text-white">
              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">¿Listo para dar el siguiente paso? <span className="font-script text-brand-400">Te esperamos</span></h2>
              <p className="mt-4 text-white/70">Escríbenos por WhatsApp o visítanos en nuestra oficina. Un asesor te acompaña en todo el proceso.</p>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-4 font-bold transition hover:bg-brand-600">
                <MessageCircle size={20} /> 098 086 6972
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: MapPin, t: 'Oficina Pelileo', d: 'Av. Confraternidad y Padre Chacón', href: 'https://maps.google.com/?q=Av.+Confraternidad+y+Padre+Chac%C3%B3n,+Pelileo,+Ecuador' },
                { icon: MessageCircle, t: 'WhatsApp', d: '098 086 6972', href: WHATSAPP },
                { icon: Clock, t: 'Horario', d: 'Lunes a viernes · consulta horarios de atención' },
                { icon: Share2, t: 'Síguenos', d: 'CrediApoyo en Facebook y TikTok' },
              ].map(({ icon: Icon, t, d, href }) => {
                const Tag = href ? 'a' : 'div'
                return (
                  <Tag key={t} {...(href ? { href, target: '_blank', rel: 'noreferrer' } : {})} className="rounded-[1.5rem] bg-white p-6 ring-1 ring-ink-100 shadow-sm transition hover:shadow-lg hover:ring-brand-200">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-500"><Icon size={22} /></span>
                    <p className="mt-4 font-extrabold text-ink-900">{t}</p>
                    <p className="text-sm text-ink-500">{d}</p>
                  </Tag>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-ink-100 bg-white pb-10 pt-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 md:flex-row md:justify-between md:px-6">
          <img src={logo} alt="CrediApoyo" className="h-12 w-auto" />
          <div className="text-center md:text-left text-xs text-ink-400 space-y-1">
            <p>Constituida y regulada por la SEPS · Resolución SEPS-IGS-INSEPS-CO-CCCA-2026-00071</p>
            <p>Tnlgo. Carlos Chango · Gerente General · © {new Date().getFullYear()} CrediApoyo Institución Financiera</p>
          </div>
          <div className="flex gap-2 text-ink-500">
            <a href="#" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full bg-ink-50 hover:bg-brand-500 hover:text-white"><Facebook size={18} /></a>
            <a href="#" aria-label="TikTok" className="grid h-10 w-10 place-items-center rounded-full bg-ink-50 hover:bg-brand-500 hover:text-white"><TikTokIcon /></a>
          </div>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Escríbenos por WhatsApp"
        className="fixed right-4 bottom-5 lg:bottom-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-600/30 transition hover:scale-110">
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28" className="relative"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1 15.36-12.2 9.8 9.8 0 0 1 2.89 6.98c0 5.45-4.43 9.87-9.87 9.87m8.41-18.29A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41"/></svg>
      </a>
    </>
  )
}
