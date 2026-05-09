import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import Button from '../ui/Button';

/* ── Animated counter ────────────────────────── */
function Counter({ to, suffix = '', duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(eased * to));
      if (p < 1) requestAnimationFrame(tick);
      else setVal(to);
    };
    requestAnimationFrame(tick);
  }, [inView, to, duration]);

  return <span ref={ref}>{val}{suffix}</span>;
}

const STATS = [
  { to: 500, suffix: '+', label: 'Pacientes atendidos' },
  { to: 96,  suffix: '%', label: 'Satisfacción clínica' },
  { to: 100, suffix: '+', label: 'Polimorfismos analizados' },
];

/* ── Floating dot ─────────────────────────── */
function Dot({ cx, cy, r, delay }: { cx: number; cy: number; r: number; delay: number }) {
  return (
    <motion.circle cx={cx} cy={cy} r={r} fill="#89cff4"
      animate={{ opacity: [0.1, 0.65, 0.1], r: [r, r * 1.7, r] }}
      transition={{ duration: 3.5 + delay, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY    = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const fadeOut = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden grid-texture"
      style={{ paddingTop: '10rem', paddingBottom: '8rem' }}
    >
      {/* Parallax glows */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }}>
        <div className="absolute top-1/4 right-[-8%] w-[750px] h-[750px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(137,207,244,0.07) 0%, transparent 68%)' }} />
        <div className="absolute bottom-1/3 left-[-4%] w-[550px] h-[550px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(20,106,139,0.1) 0%, transparent 68%)' }} />
      </motion.div>

      {/* Background "GEN" ghost text */}
      <div className="absolute inset-0 flex items-center justify-end pointer-events-none select-none overflow-hidden"
        style={{ opacity: 0.028, paddingRight: '2rem' }}>
        <span className="font-display font-black text-white"
          style={{ fontSize: 'clamp(14rem, 28vw, 26rem)', lineHeight: 1, letterSpacing: '-0.04em' }}>
          GEN
        </span>
      </div>

      {/* SVG constellation */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.7 }}>
        <Dot cx={70}  cy={150} r={2}   delay={0}   />
        <Dot cx={180} cy={70}  r={1.5} delay={0.7} />
        <Dot cx={320} cy={190} r={2.5} delay={1.3} />
        <Dot cx={85}  cy={330} r={1.5} delay={0.4} />
        <Dot cx={240} cy={410} r={2}   delay={2}   />
        <Dot cx={420} cy={120} r={1.5} delay={1.1} />
      </svg>

      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12 w-full"
        style={{ opacity: fadeOut }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="flex items-center gap-4 mb-10"
        >
          <motion.span
            animate={{ scaleX: [0, 1] }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="block w-8 h-px bg-[#89cff4]/60 origin-left"
          />
          <span className="text-[11px] font-semibold tracking-[0.3em] text-[#89cff4] uppercase">
            Nutrigenética de precisión
          </span>
        </motion.div>

        {/* Headline — clip-path reveal */}
        {['Tu nutrición exacta,', 'escrita en tu ADN.'].map((line, i) => (
          <div key={line} className="overflow-hidden" style={{ marginBottom: i === 0 ? '0.2rem' : '3rem' }}>
            <motion.h1
              initial={{ y: '115%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`font-display font-black leading-[0.95] tracking-tight ${i === 1 ? 'text-gradient' : 'text-white'}`}
              style={{ fontSize: 'clamp(3rem, 8.5vw, 7.5rem)' }}
            >
              {line}
            </motion.h1>
          </div>
        ))}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          {/* Left */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-[#bfc8ce] leading-[1.75] mb-10"
              style={{ fontSize: '1.15rem', maxWidth: '46ch' }}
            >
              Descubrimos cómo responde tu biología a los alimentos y diseñamos
              una estrategia nutricional guiada por expertas — adaptada a ti,
              no a una media estadística.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex flex-wrap gap-4"
            >
              <Button variant="primary" size="lg" href="#contacto">
                Agendar valoración gratuita
              </Button>
              <Button variant="outline" size="lg" href="#servicios">
                Ver programas
              </Button>
            </motion.div>
          </div>

          {/* Right: stats panel */}
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl relative overflow-hidden"
            style={{
              background: 'rgba(255,255,255,0.025)',
              border: '1px solid rgba(137,207,244,0.12)',
              backdropFilter: 'blur(20px)',
              padding: '2rem 2.5rem',
            }}
          >
            {/* Scan line */}
            <div className="relative overflow-hidden h-px w-full rounded-full mb-6"
              style={{ background: 'rgba(255,255,255,0.05)' }}>
              <motion.div
                className="absolute inset-y-0 left-0"
                style={{ width: '35%', background: 'linear-gradient(90deg, transparent, #89cff4, transparent)' }}
                animate={{ x: ['-100%', '400%'] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.2 }}
              />
            </div>

            <p className="text-[10px] tracking-[0.28em] text-[#89cff4] uppercase font-bold mb-6">
              Métricas clínicas 2025
            </p>

            <div className="space-y-5">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-[#bfc8ce]">{s.label}</span>
                  <span className="font-display font-black text-white" style={{ fontSize: '1.6rem' }}>
                    <Counter to={s.to} suffix={s.suffix} duration={1.6} />
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-white/5 flex items-center gap-3">
              <motion.span
                animate={{ scale: [1, 1.6, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-[#89cff4] shrink-0"
              />
              <p className="text-[11px] text-[#899298]">
                Datos de clientes activos · Actualizado 2025
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
        className="absolute bottom-10 left-12 flex items-center gap-4"
      >
        <motion.div
          animate={{ y: [0, 7, 0] }} transition={{ duration: 1.9, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-[#89cff4]/22 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-[#89cff4]/45" />
        </motion.div>
        <span className="text-[10px] tracking-[0.22em] text-[#899298] uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}
