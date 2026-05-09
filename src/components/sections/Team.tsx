import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import type { MouseEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { TEAM } from '../../data';
import SectionHeader from '../ui/SectionHeader';

function TeamCard({ member, index }: { member: (typeof TEAM)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });
  const rotateX = useTransform(sy, [-0.5, 0.5], ['6deg', '-6deg']);
  const rotateY = useTransform(sx, [-0.5, 0.5], ['-6deg', '6deg']);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ margin: '-60px' }}
      transition={{ duration: 0.75, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Float */}
      <motion.div
        animate={{ y: [0, index === 0 ? -8 : -6, 0] }}
        transition={{ duration: index === 0 ? 4.5 : 5.2, repeat: Infinity, ease: 'easeInOut', delay: index * 0.8 }}
        style={{ perspective: 1000 }}
      >
        <motion.div
          ref={ref}
          onMouseMove={onMove}
          onMouseLeave={() => { mx.set(0); my.set(0); }}
          style={{
            rotateX, rotateY, transformStyle: 'preserve-3d',
            background: 'rgba(13,17,24,0.88)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.45), 0 0 0 1px rgba(137,207,244,0.08)',
            height: '220px',
          }}
          whileHover={{ scale: 1.02, boxShadow: '0 28px 70px rgba(0,0,0,0.55), 0 0 0 1px rgba(137,207,244,0.25)' }}
          transition={{ type: 'spring' as const, stiffness: 220, damping: 22 }}
          className="relative rounded-2xl overflow-hidden cursor-default group flex"
        >
          {/* Hover glow */}
          <div className="absolute inset-0 rounded-2xl pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(137,207,244,0.06) 0%, transparent 65%)' }} />

          {/* PHOTO — izquierda, rectangular */}
          <div className="relative shrink-0 overflow-hidden" style={{ width: '180px' }}>
            <motion.img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover object-top"
              style={{ filter: 'grayscale(20%)' }}
              whileHover={{ filter: 'grayscale(0%)', scale: 1.04 }}
              transition={{ duration: 0.6 }}
            />
            <div className="absolute inset-0"
              style={{ background: 'linear-gradient(to right, transparent 65%, rgba(13,17,24,0.7))' }} />
          </div>

          {/* INFO — derecha */}
          <div className="flex flex-col justify-between flex-1 relative z-10" style={{ padding: '1.4rem 1.6rem' }}>
            <div>
              {/* Número + specialty */}
              <div className="flex items-center gap-2 mb-3">
                <span className="font-display font-black text-[9px] tracking-[0.28em] text-[#89cff4]/45">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-[8px] font-bold tracking-[0.18em] text-[#89cff4] uppercase bg-[#89cff4]/8 border border-[#89cff4]/18 rounded-full px-2.5 py-1">
                  {member.specialty}
                </span>
              </div>

              {/* Nombre */}
              <h3 className="font-display font-black text-white leading-tight mb-1" style={{ fontSize: '1.2rem' }}>
                {member.name}
              </h3>
              <p className="text-[#89cff4] font-medium" style={{ fontSize: '0.72rem', letterSpacing: '0.04em' }}>
                {member.title}
              </p>

              {/* Línea acento */}
              <div className="h-px my-3 group-hover:w-full transition-all duration-500"
                style={{ width: '2rem', background: 'linear-gradient(90deg, #89cff4, rgba(137,207,244,0.15))' }} />

              {/* Credentials — solo 2 para que quepan */}
              <ul className="space-y-1.5">
                {member.credentials.slice(0, 2).map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <CheckCircle2 size={11} className="text-[#89cff4] shrink-0 mt-0.5" />
                    <span className="text-[#bfc8ce] leading-snug" style={{ fontSize: '0.72rem' }}>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {[0, 1, 2].map((j) => (
                  <motion.span key={j}
                    className="block w-1 h-1 rounded-full bg-[#89cff4]"
                    animate={{ scale: [1, 1.6, 1], opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 2, delay: j * 0.4, repeat: Infinity }}
                  />
                ))}
                <span className="text-[#899298] ml-1" style={{ fontSize: '0.68rem' }}>Disponible</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(137,207,244,0.12)' }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring' as const, stiffness: 400, damping: 20 }}
                onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-[#89cff4] font-bold border border-[#89cff4]/22 rounded-lg cursor-pointer transition-all"
                style={{ fontSize: '0.7rem', padding: '0.35rem 0.75rem', letterSpacing: '0.04em' }}
              >
                Agendar →
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Team() {
  return (
    <section id="equipo" className="relative" style={{ paddingTop: '8rem', paddingBottom: '8rem', background: '#0d1821' }}>
      <div className="section-divider" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full -translate-y-1/2"
          style={{ background: 'radial-gradient(circle, rgba(137,207,244,0.04) 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <SectionHeader
          number="02"
          label="Equipo médico"
          title={<>Expertas que guían<br /><span className="text-gradient">tu proceso</span></>}
          description="Criterio clínico riguroso y tecnología genómica avanzada para un acompañamiento de excelencia."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TEAM.map((m, i) => <TeamCard key={m.id} member={m} index={i} />)}
        </div>
      </div>
    </section>
  );
}
