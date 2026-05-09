import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { VP } from '../../lib/motion';

const TESTIMONIALS = [
  { name: 'María González', age: 34, location: 'Madrid',    service: 'Salud Preventiva', avatar: 'MG', color: '#89cff4', result: '−8 kg en 3 meses',            quote: 'Llevaba años probando dietas sin resultados duraderos. Con FuturGEN entendí que mi metabolismo simplemente necesitaba otro enfoque. En 3 meses perdí 8 kilos sin pasar hambre, pero sobre todo me siento con una energía que no había tenido en años.' },
  { name: 'Carlos Medina',  age: 42, location: 'Barcelona', service: 'Deportivo',         avatar: 'CM', color: '#80d1f5', result: 'Recuperación 40% más rápida', quote: 'Compito en triatlón y siempre llegaba sobreentrenado a las grandes pruebas. El análisis genético reveló que mi recuperación muscular es más lenta que la media. Este año batí mi mejor marca personal en Ironman.' },
  { name: 'Ana Puerta',     age: 28, location: 'Valencia',  service: 'Digestivo',         avatar: 'AP', color: '#c1e8ff', result: 'Sin síntomas en 6 semanas',    quote: 'Tenía inflamación crónica y digestiones muy pesadas. FuturGEN identificó intolerancias que nunca habría detectado por síntomas y en 6 semanas desaparecieron los problemas que llevaba 4 años arrastrando.' },
  { name: 'Javier Ruiz',    age: 51, location: 'Sevilla',   service: 'Premium',           avatar: 'JR', color: '#89cff4', result: 'Colesterol normalizado',        quote: 'Mi médico quería medicarme por el colesterol. Decidí intentarlo con FuturGEN antes de ese paso. En 5 meses, con la dieta adaptada a mis marcadores genéticos, los valores se normalizaron completamente.' },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [dir, setDir]       = useState(1);

  const go = useCallback((d: number) => {
    setDir(d);
    setActive((p) => (p + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [go]);

  const t = TESTIMONIALS[active];

  const slideVariants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 50 : -50 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
    exit:   (d: number) => ({ opacity: 0, x: d > 0 ? -50 : 50, transition: { duration: 0.3, ease: 'easeIn' as const } }),
  };

  return (
    <section className="relative overflow-hidden"
      style={{ paddingTop: '8rem', paddingBottom: '8rem', background: 'linear-gradient(180deg,#08121C 0%,#0b0f11 50%,#08121C 100%)' }}>
      <div className="section-divider" />
      <div className="absolute top-16 left-8 lg:left-24 font-display font-black text-[#89cff4] pointer-events-none select-none"
        style={{ fontSize: '12rem', lineHeight: 1, opacity: 0.035 }}>"</div>

      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <SectionHeader
          number="06"
          label="Lo que dicen nuestros clientes"
          title={<>Resultados que <span className="text-gradient">hablan solos</span></>}
          description="Personas reales, objetivos reales. Algunos de los cambios que hemos acompañado."
        />

        {/* Main card */}
        <AnimatePresence custom={dir} mode="wait">
          <motion.div
            key={active}
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="rounded-2xl overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(137,207,244,0.1)' }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-5">
              {/* Left */}
              <div className="lg:col-span-2 flex flex-col justify-between"
                style={{ padding: '3rem', background: 'rgba(137,207,244,0.025)', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
                <div>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, type: 'spring' as const, stiffness: 320, damping: 24 }}
                    className="w-20 h-20 rounded-full flex items-center justify-center font-display font-black text-2xl text-[#003548] mb-6"
                    style={{ background: `linear-gradient(135deg, ${t.color}, rgba(137,207,244,0.6))` }}
                  >
                    {t.avatar}
                  </motion.div>
                  <h3 className="font-display font-black text-white text-xl">{t.name}</h3>
                  <p className="text-[#899298] text-sm mt-1">{t.age} años · {t.location}</p>
                  <div className="mt-5">
                    <p className="text-[9px] tracking-[0.22em] text-[#89cff4]/55 uppercase font-bold mb-1">Programa</p>
                    <p className="text-sm text-[#89cff4] font-semibold">{t.service}</p>
                  </div>
                </div>
                <div className="mt-8 rounded-xl" style={{ padding: '1rem 1.25rem', background: 'rgba(137,207,244,0.08)', border: '1px solid rgba(137,207,244,0.15)' }}>
                  <p className="text-[9px] tracking-[0.2em] text-[#89cff4]/55 uppercase font-bold mb-1">Resultado</p>
                  <p className="font-display font-black text-white text-lg">{t.result}</p>
                </div>
              </div>

              {/* Right */}
              <div className="lg:col-span-3 flex flex-col justify-between" style={{ padding: '3rem' }}>
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <motion.svg key={i}
                          initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.06, type: 'spring' as const, stiffness: 400, damping: 15 }}
                          width="14" height="14" viewBox="0 0 14 14" fill="#89cff4">
                          <path d="M7 1l1.5 4.5H13l-3.5 3 1.5 4.5L7 10.5 3 13l1.5-4.5L1 5.5h4.5L7 1z" />
                        </motion.svg>
                      ))}
                    </div>
                    <Quote size={28} className="text-[#89cff4]/12" />
                  </div>
                  <blockquote className="text-[#e0e3e5] leading-[1.85] font-light" style={{ fontSize: '1.1rem' }}>
                    "{t.quote}"
                  </blockquote>
                </div>

                <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/5">
                  <div className="flex gap-2">
                    {TESTIMONIALS.map((_, i) => (
                      <button key={i} onClick={() => { setDir(i > active ? 1 : -1); setActive(i); }}
                        className="rounded-full transition-all duration-300 cursor-pointer"
                        style={{ width: i === active ? '1.5rem' : '0.5rem', height: '0.5rem', background: i === active ? '#89cff4' : 'rgba(137,207,244,0.22)' }} />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {[-1, 1].map((d) => (
                      <motion.button key={d}
                        whileHover={{ scale: 1.1, backgroundColor: 'rgba(137,207,244,0.1)' }}
                        whileTap={{ scale: 0.9 }}
                        transition={{ type: 'spring' as const, stiffness: 420, damping: 28 }}
                        onClick={() => go(d)}
                        className="w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer transition-colors"
                        style={{ border: '1px solid rgba(137,207,244,0.2)' }}>
                        {d === -1 ? <ChevronLeft size={15} className="text-[#89cff4]" /> : <ChevronRight size={15} className="text-[#89cff4]" />}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Mini cards */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5"
          initial="hidden" whileInView="show" viewport={VP}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
        >
          {TESTIMONIALS.map((tt, i) => (
            <motion.button key={tt.name}
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } }}
              onClick={() => { setDir(i > active ? 1 : -1); setActive(i); }}
              whileHover={{ y: -3 }}
              transition={{ type: 'spring' as const, stiffness: 400, damping: 20 }}
              className="text-left rounded-xl cursor-pointer transition-colors"
              style={{ padding: '1rem 1.25rem', background: i === active ? 'rgba(137,207,244,0.06)' : 'rgba(255,255,255,0.02)', border: i === active ? '1px solid rgba(137,207,244,0.22)' : '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black text-[#003548]"
                  style={{ background: `linear-gradient(135deg, ${tt.color}, rgba(137,207,244,0.6))` }}>
                  {tt.avatar}
                </div>
                <span className="text-xs font-semibold text-white">{tt.name.split(' ')[0]}</span>
              </div>
              <p className="text-[10px] text-[#89cff4] font-bold tracking-wide">{tt.result}</p>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
