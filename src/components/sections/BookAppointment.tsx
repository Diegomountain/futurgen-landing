import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Calendar } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { fadeUp, staggerContainer, staggerItem, VP } from '../../lib/motion';

const OPTS = ['Deportivo — Optimización de rendimiento', 'Salud Preventiva — Longevidad activa', 'Digestivo — Control clínico', 'Premium — Elite Concierge', 'No lo sé todavía'];
const BENEFITS = ['Sin coste ni compromiso', 'Diagnóstico personalizado de tus necesidades', 'Orientación hacia el programa más adecuado', '100% online, cuando mejor te venga'];

const inputCls = 'w-full bg-[#1d2022] border border-[#40484d]/50 focus:border-[#89cff4]/55 outline-none rounded-xl px-4 py-3.5 text-sm text-white placeholder-[#40484d] transition-colors duration-200';

export default function BookAppointment() {
  const [done, setDone] = useState(false);
  const onSubmit = (e: FormEvent) => { e.preventDefault(); setDone(true); };

  return (
    <section id="contacto" className="bg-[#08121C] relative overflow-hidden" style={{ paddingTop: '8rem', paddingBottom: '8rem' }}>
      <div className="section-divider" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(137,207,244,0.05) 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <SectionHeader
          number="06"
          label="Primer paso"
          title="Agenda tu valoración gratuita"
          description="Una sesión de diagnóstico sin coste donde te escuchamos, analizamos tus objetivos y te presentamos el plan más adecuado."
          align="center"
        />

        <motion.div
          {...fadeUp(0.1)}
          className="rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-5"
          style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          {/* Left */}
          <div className="lg:col-span-2 flex flex-col justify-between"
            style={{ padding: '3.5rem 3rem', background: 'rgba(137,207,244,0.03)', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
            <div>
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-8"
                style={{ background: 'rgba(137,207,244,0.1)', border: '1px solid rgba(137,207,244,0.15)' }}>
                <Calendar size={24} className="text-[#89cff4]" />
              </div>
              <h3 className="font-display font-bold text-white text-2xl mb-4">¿Qué incluye la cita?</h3>
              <p className="text-[#bfc8ce] leading-relaxed mb-10">
                Una llamada de 30 minutos con una de nuestras especialistas para conocerte y orientarte hacia el programa más adecuado.
              </p>
              <motion.ul
                className="space-y-5"
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={VP}
              >
                {BENEFITS.map((b) => (
                  <motion.li key={b} variants={staggerItem} className="flex items-start gap-4 text-[#bfc8ce]">
                    <CheckCircle2 size={15} className="text-[#89cff4] shrink-0 mt-0.5" />
                    <span className="text-sm">{b}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
            <p className="text-[11px] text-[#899298] leading-relaxed mt-10 pt-8 border-t border-white/6">
              Recibirás confirmación en menos de 24 horas.
            </p>
          </div>

          {/* Right */}
          <div className="lg:col-span-3" style={{ padding: '3.5rem 3rem' }}>
            {done ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, type: 'spring' as const, stiffness: 320, damping: 26 }}
                className="h-full flex flex-col items-center justify-center text-center py-16"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: 'spring' as const, stiffness: 360, damping: 22 }}
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                  style={{ background: 'rgba(137,207,244,0.1)', border: '1px solid rgba(137,207,244,0.2)' }}
                >
                  <CheckCircle2 size={36} className="text-[#89cff4]" />
                </motion.div>
                <h3 className="font-display font-bold text-white text-2xl mb-4">¡Solicitud recibida!</h3>
                <p className="text-[#bfc8ce] max-w-sm leading-relaxed text-sm">
                  Te contactaremos en menos de 24 horas para confirmar tu valoración gratuita.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[['Nombre','text','Tu nombre'],['Apellidos','text','Tus apellidos']].map(([l,t,p]) => (
                    <div key={l} className="space-y-2">
                      <label className="text-[10px] font-bold tracking-[0.2em] text-[#bfc8ce] uppercase">{l}</label>
                      <input type={t} required placeholder={p} className={inputCls} />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[['Email','email','email@ejemplo.com'],['Teléfono','tel','+34 000 000 000']].map(([l,t,p]) => (
                    <div key={l} className="space-y-2">
                      <label className="text-[10px] font-bold tracking-[0.2em] text-[#bfc8ce] uppercase">{l}</label>
                      <input type={t} required={l==='Email'} placeholder={p} className={inputCls} />
                    </div>
                  ))}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-[0.2em] text-[#bfc8ce] uppercase">Servicio de interés</label>
                  <select className={`${inputCls} appearance-none cursor-pointer text-[#bfc8ce]`}>
                    {OPTS.map(o => <option key={o} value={o} className="bg-[#1d2022]">{o}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-[0.2em] text-[#bfc8ce] uppercase">¿Cuál es tu objetivo?</label>
                  <textarea rows={3} placeholder="Cuéntanos qué buscas conseguir..." className={`${inputCls} resize-none`} />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01, filter: 'brightness(1.08)' }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring' as const, stiffness: 420, damping: 28 }}
                  className="w-full bg-[#89cff4] text-[#003548] font-black rounded-xl cursor-pointer"
                  style={{ paddingTop: '1rem', paddingBottom: '1rem', fontSize: '0.95rem' }}
                >
                  Confirmar solicitud de valoración gratuita
                </motion.button>
                <p className="text-center text-xs text-[#899298]">Sin compromiso · Respuesta en menos de 24h</p>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
