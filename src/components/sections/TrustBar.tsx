import { motion } from 'framer-motion';

const BADGES = [
  { icon: '🧬', text: 'Análisis genómico certificado' },
  { icon: '🔒', text: 'RGPD Compliant' },
  { icon: '🏥', text: 'Criterio clínico validado' },
  { icon: '⚗️', text: 'Laboratorio ISO 15189' },
  { icon: '⭐', text: '4.9 / 5 valoración media' },
  { icon: '🌍', text: 'Atención en toda España' },
];

export default function TrustBar() {
  return (
    <div
      className="relative overflow-hidden border-y"
      style={{
        background: 'rgba(137,207,244,0.03)',
        borderColor: 'rgba(137,207,244,0.1)',
        paddingTop: '1.25rem',
        paddingBottom: '1.25rem',
      }}
    >
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #08121C, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, #08121C, transparent)' }} />

      {/* Infinite scroll marquee */}
      <motion.div
        className="flex gap-0 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        {[...BADGES, ...BADGES].map((b, i) => (
          <div
            key={i}
            className="inline-flex items-center gap-2.5 shrink-0"
            style={{ padding: '0 2.5rem' }}
          >
            <span className="text-base">{b.icon}</span>
            <span
              className="text-xs font-semibold tracking-wide text-[#bfc8ce]"
              style={{ whiteSpace: 'nowrap' }}
            >
              {b.text}
            </span>
            <span className="text-[#89cff4]/20 text-lg font-thin ml-2">|</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
