import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { fadeUp } from '../../lib/motion';

interface Props {
  number: string;
  label: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeader({ number, label, title, description, align = 'left' }: Props) {
  const center = align === 'center';
  return (
    <motion.div
      {...fadeUp(0)}
      style={{ marginBottom: '5rem' }}
      className={center ? 'text-center' : ''}
    >
      <div className={`flex items-center gap-4 mb-5 ${center ? 'justify-center' : ''}`}>
        <span className="font-display font-black text-[10px] tracking-[0.28em] text-[#89cff4]/45 uppercase">
          {number}
        </span>
        <span className="block w-6 h-px bg-[#89cff4]/35" />
        <span className="text-[10px] font-semibold tracking-[0.25em] text-[#89cff4] uppercase">
          {label}
        </span>
      </div>

      <h2
        className="font-display font-black text-white leading-[1.04] tracking-tight"
        style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)' }}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`text-[#bfc8ce] mt-5 leading-[1.75] ${center ? 'mx-auto' : ''}`}
          style={{ fontSize: '1.1rem', maxWidth: '52ch' }}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
