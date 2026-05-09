import { motion } from 'framer-motion';
import { fadeUp } from '../../lib/motion';

export default function CTAFinal() {
  return (
    <section className="bg-[#08121C] relative overflow-hidden" style={{ paddingTop: '10rem', paddingBottom: '10rem' }}>
      <div className="section-divider" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ width: '900px', height: '600px', background: 'radial-gradient(ellipse, rgba(137,207,244,0.07) 0%, transparent 70%)' }} />
      </div>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        style={{ opacity: 0.025 }}>
        <span className="font-display font-black text-white"
          style={{ fontSize: 'clamp(10rem, 22vw, 20rem)', letterSpacing: '-0.04em', lineHeight: 1 }}>
          ADN
        </span>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <motion.div {...fadeUp(0)} className="space-y-0">
          <div className="flex items-center justify-center gap-4 mb-10">
            <span className="block w-8 h-px bg-[#89cff4]/50" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-[#89cff4] uppercase">El primer paso es gratis</span>
            <span className="block w-8 h-px bg-[#89cff4]/50" />
          </div>

          <h2 className="font-display font-black text-white leading-[1.04] tracking-tight mb-8"
            style={{ fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)' }}>
            Da el primer paso hacia<br />
            tu versión <span className="text-gradient">más optimizada</span>.
          </h2>

          <p className="text-[#bfc8ce] mb-14 leading-[1.75] mx-auto"
            style={{ fontSize: '1.15rem', maxWidth: '48ch' }}>
            Tu genética no cambia, pero lo que haces con ella sí puede transformar
            tu rendimiento, tu salud y tu calidad de vida.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.04, boxShadow: '0 0 60px rgba(137,207,244,0.3)' }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring' as const, stiffness: 360, damping: 22 }}
              className="bg-white text-[#08121C] font-black rounded-full cursor-pointer"
              style={{ padding: '1.1rem 3rem', fontSize: '1rem' }}
            >
              Agendar valoración gratuita
            </motion.a>
            <motion.a
              href="#servicios"
              whileHover={{ color: '#fff' }}
              transition={{ duration: 0.2 }}
              className="text-[#bfc8ce] text-base font-medium underline underline-offset-4 transition-colors"
            >
              Ver nuestros programas
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
