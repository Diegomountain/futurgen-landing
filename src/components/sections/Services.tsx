import { motion } from 'framer-motion';
import { SERVICES } from '../../data';
import SectionHeader from '../ui/SectionHeader';
import { staggerContainer, staggerItem, VP } from '../../lib/motion';

export default function Services() {
  return (
    <section id="servicios" className="bg-[#08121C] relative overflow-hidden" style={{ paddingTop: '8rem', paddingBottom: '8rem' }}>
      <div className="section-divider" />
      <div className="absolute inset-0 grid-texture pointer-events-none" style={{ opacity: 0.5 }} />

      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <SectionHeader
          number="03"
          label="Programas de precisión"
          title={<>Nuestras <span className="text-gradient">especialidades</span></>}
          description="Cada programa parte del análisis genético y se adapta a un perfil específico con criterio clínico experto."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={VP}
        >
          {SERVICES.map((s) => (
            <motion.div
              key={s.id}
              variants={staggerItem}
              whileHover={{ y: -5, borderColor: 'rgba(137,207,244,0.22)' }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="relative rounded-2xl group cursor-default"
              style={{
                padding: '2.5rem',
                background: s.featured ? 'rgba(137,207,244,0.04)' : 'rgba(255,255,255,0.02)',
                border: s.featured ? '1px solid rgba(137,207,244,0.2)' : '1px solid rgba(255,255,255,0.06)',
                backdropFilter: 'blur(16px)',
              }}
            >
              {s.featured && (
                <div className="absolute -top-3.5 left-7">
                  <span className="text-[9px] font-black tracking-[0.22em] uppercase bg-[#89cff4] text-[#003548] px-3 py-1 rounded-full">
                    Más completo
                  </span>
                </div>
              )}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-[9px] tracking-[0.25em] font-black text-[#89cff4]/70 uppercase mb-2">{s.label}</p>
                  <h3 className="font-display font-black text-white text-2xl leading-tight">{s.title}</h3>
                </div>
                <div className="text-3xl ml-4 mt-1 group-hover:scale-110 transition-transform duration-300">{s.icon}</div>
              </div>
              <div className="h-px mb-6 group-hover:w-full transition-all duration-500"
                style={{ width: '3rem', background: 'linear-gradient(90deg, rgba(137,207,244,0.5), transparent)' }} />
              <p className="text-[#899298] leading-[1.75] mb-8" style={{ fontSize: '0.95rem' }}>{s.description}</p>
              <div className="flex items-center justify-between pt-5 border-t border-white/5">
                <div>
                  <p className="text-[9px] tracking-[0.2em] text-[#89cff4]/55 font-bold uppercase mb-1">Perfil</p>
                  <p className="text-xs text-[#899298]">{s.profile}</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring' as const, stiffness: 420, damping: 28 }}
                  onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`ml-6 shrink-0 px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-all ${
                    s.featured ? 'bg-[#89cff4] text-[#003548] hover:brightness-110' : 'border border-[#89cff4]/35 text-[#89cff4] hover:bg-[#89cff4]/8'
                  }`}
                >
                  Solicitar
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
