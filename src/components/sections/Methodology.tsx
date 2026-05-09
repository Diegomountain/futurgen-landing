import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useInView, AnimatePresence, useSpring, useMotionValue, useAnimationFrame } from 'framer-motion';
import { METHODOLOGY } from '../../data';
import SectionHeader from '../ui/SectionHeader';
import { fadeUp } from '../../lib/motion';

const STEP_DELAY = 850;

interface Point { x: number; y: number }

/* ─── Card ─────────────────────────────────────────────── */
function StepCard({
  step, state, cardRef,
}: {
  step: (typeof METHODOLOGY)[0];
  state: 'pending' | 'active' | 'done';
  cardRef: (el: HTMLDivElement | null) => void;
}) {
  const lit    = state !== 'pending';
  const active = state === 'active';

  return (
    <motion.div
      ref={cardRef}
      className="relative rounded-2xl overflow-hidden"
      animate={{
        opacity: state === 'pending' ? 0.32 : 1,
        scale:   active ? 1.025 : 1,
      }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        padding: '2rem 1.75rem',
        background: lit ? 'rgba(137,207,244,0.045)' : 'rgba(255,255,255,0.018)',
        border: active
          ? '1px solid rgba(137,207,244,0.65)'
          : lit
            ? '1px solid rgba(137,207,244,0.24)'
            : '1px solid rgba(255,255,255,0.06)',
        boxShadow: active
          ? '0 0 48px rgba(137,207,244,0.22), inset 0 0 24px rgba(137,207,244,0.05)'
          : lit ? '0 0 18px rgba(137,207,244,0.08)' : 'none',
      }}
    >
      {/* Pulsing ring while active */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="ring"
            className="absolute inset-0 rounded-2xl pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.75, 0] }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ border: '1px solid rgba(137,207,244,0.65)', boxShadow: '0 0 20px rgba(137,207,244,0.25)' }}
          />
        )}
      </AnimatePresence>

      {/* Ghost number */}
      <div className="step-ghost mb-2 leading-none select-none transition-all duration-700"
        style={{ fontSize: '4rem', opacity: lit ? 0.2 : 0.07 }}>
        {step.step}
      </div>

      <div className="-mt-2 relative z-10">
        <motion.div
          className="w-2 h-2 rounded-full mb-3"
          animate={{
            backgroundColor: lit ? '#89cff4' : 'rgba(137,207,244,0.2)',
            boxShadow: active ? '0 0 10px 4px rgba(137,207,244,0.7)' : 'none',
          }}
          transition={{ duration: 0.35 }}
        />
        <h4 className="font-display font-black text-lg mb-3 leading-snug transition-colors duration-500"
          style={{ color: lit ? '#fff' : 'rgba(255,255,255,0.32)' }}>
          {step.title}
        </h4>
        <p className="text-sm leading-[1.75] transition-colors duration-500"
          style={{ color: lit ? '#bfc8ce' : 'rgba(137,144,152,0.32)' }}>
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

/* ─── Traveling ball ────────────────────────────────────── */
function Ball({ points, activeIdx }: { points: Point[]; activeIdx: number }) {
  const rippleRef = useRef<SVGCircleElement>(null);
  const haloRef   = useRef<SVGCircleElement>(null);
  const coreRef   = useRef<SVGCircleElement>(null);
  const centerRef = useRef<SVGCircleElement>(null);

  const rawX = useMotionValue(points[0]?.x ?? 0);
  const rawY = useMotionValue(points[0]?.y ?? 0);
  const ballX = useSpring(rawX, { stiffness: 62, damping: 16, mass: 0.7 });
  const ballY = useSpring(rawY, { stiffness: 62, damping: 16, mass: 0.7 });

  // Update target when step changes
  useEffect(() => {
    const idx = Math.max(0, Math.min(activeIdx, points.length - 1));
    if (points[idx]) {
      rawX.set(points[idx].x);
      rawY.set(points[idx].y);
    }
  }, [activeIdx, points, rawX, rawY]);

  // Push spring position to DOM every frame — zero React overhead
  useAnimationFrame(() => {
    const x = String(ballX.get());
    const y = String(ballY.get());
    rippleRef.current?.setAttribute('cx', x);
    rippleRef.current?.setAttribute('cy', y);
    haloRef.current?.setAttribute('cx', x);
    haloRef.current?.setAttribute('cy', y);
    coreRef.current?.setAttribute('cx', x);
    coreRef.current?.setAttribute('cy', y);
    centerRef.current?.setAttribute('cx', x);
    centerRef.current?.setAttribute('cy', y);
  });

  if (!points[0]) return null;

  return (
    <>
      {/* Expanding ripple */}
      <circle ref={rippleRef}
        cx={points[0].x} cy={points[0].y} r={10}
        fill="none" stroke="rgba(137,207,244,0.3)" strokeWidth="1">
        <animate attributeName="r"       values="8;26;8"    dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite" />
      </circle>

      {/* Soft halo */}
      <circle ref={haloRef}
        cx={points[0].x} cy={points[0].y} r={9}
        fill="rgba(137,207,244,0.15)"
        style={{ filter: 'blur(4px)' }} />

      {/* Core glow */}
      <circle ref={coreRef}
        cx={points[0].x} cy={points[0].y} r={5}
        fill="#89cff4"
        style={{ filter: 'drop-shadow(0 0 6px rgba(137,207,244,0.9))' }} />

      {/* White hot center */}
      <circle ref={centerRef}
        cx={points[0].x} cy={points[0].y} r={2.2}
        fill="white" opacity={0.9} />
    </>
  );
}

/* ─── Section ───────────────────────────────────────────── */
export default function Methodology() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef    = useRef<HTMLDivElement>(null);
  const isInView   = useInView(sectionRef, { margin: '-120px' });

  const [activeIdx,  setActiveIdx]  = useState(-1);
  const [cardPoints, setCardPoints] = useState<Point[]>([]);

  const cardEls = useRef<(HTMLDivElement | null)[]>([]);
  const setCardRef = useCallback((i: number) => (el: HTMLDivElement | null) => {
    cardEls.current[i] = el;
  }, []);

  const measure = useCallback(() => {
    if (!gridRef.current) return;
    const box = gridRef.current.getBoundingClientRect();
    const pts = cardEls.current
      .map(el => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
      })
      .filter(Boolean) as Point[];
    if (pts.length === METHODOLOGY.length) setCardPoints(pts);
  }, []);

  useEffect(() => {
    const t = setTimeout(measure, 100);
    window.addEventListener('resize', measure);
    return () => { clearTimeout(t); window.removeEventListener('resize', measure); };
  }, [measure]);

  useEffect(() => {
    if (!isInView) { setActiveIdx(-1); return; }
    const timers: ReturnType<typeof setTimeout>[] = [];
    METHODOLOGY.forEach((_, i) => {
      timers.push(setTimeout(() => setActiveIdx(i), 150 + i * STEP_DELAY));
    });
    timers.push(setTimeout(() => setActiveIdx(METHODOLOGY.length), 150 + METHODOLOGY.length * STEP_DELAY));
    return () => timers.forEach(clearTimeout);
  }, [isInView]);

  const getState = (i: number): 'pending' | 'active' | 'done' =>
    i < activeIdx ? 'done' : i === activeIdx ? 'active' : 'pending';

  return (
    <section ref={sectionRef} id="metodologia" className="bg-[#0b0f11] relative overflow-hidden"
      style={{ paddingTop: '8rem', paddingBottom: '8rem' }}>
      <div className="section-divider" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(20,106,139,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <SectionHeader
          number="04"
          label="Metodología"
          title={<>Tu ruta hacia la<br /><span className="text-gradient">precisión nutricional</span></>}
          description="Un proceso riguroso diseñado para extraer el máximo valor de tu biología."
        />

        <div ref={gridRef} className="relative">
          {/* SVG overlay — only the ball */}
          {cardPoints.length === METHODOLOGY.length && activeIdx >= 0 && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ overflow: 'visible', zIndex: 20 }}>
              <Ball points={cardPoints} activeIdx={Math.min(activeIdx, METHODOLOGY.length - 1)} />
            </svg>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: '1.5rem' }}>
            {METHODOLOGY.map((step, i) => (
              <StepCard key={step.step} step={step} state={getState(i)} cardRef={setCardRef(i)} />
            ))}
          </div>
        </div>

        <motion.div {...fadeUp(0.1)}
          className="flex flex-col sm:flex-row items-center gap-6 mt-16 pt-10 border-t border-white/5">
          <p className="text-[#bfc8ce] text-sm">
            El proceso empieza con una valoración inicial{' '}
            <span className="text-white font-medium">completamente gratuita</span>.
          </p>
          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring' as const, stiffness: 420, damping: 28 }}
            onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
            className="shrink-0 inline-flex items-center gap-2.5 bg-[#89cff4] text-[#003548] font-bold px-7 py-3 rounded-xl text-sm hover:brightness-110 cursor-pointer"
          >
            Comenzar mi proceso
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path d="M1 7H13M8 2L13 7L8 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
