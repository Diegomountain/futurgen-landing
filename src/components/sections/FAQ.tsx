import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ as DATA } from '../../data';
import SectionHeader from '../ui/SectionHeader';
import { VP_NEAR } from '../../lib/motion';

function Item({ item, index }: { item: (typeof DATA)[0]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VP_NEAR}
      transition={{ duration: 0.45, delay: index * 0.06, ease: 'easeOut' }}
      className="rounded-2xl overflow-hidden transition-colors duration-300"
      style={{
        background: open ? 'rgba(137,207,244,0.03)' : 'rgba(255,255,255,0.02)',
        border: open ? '1px solid rgba(137,207,244,0.2)' : '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left gap-5 cursor-pointer"
        style={{ padding: '1.5rem 1.75rem' }}
        aria-expanded={open}
      >
        <span className="font-display font-semibold text-white leading-snug" style={{ fontSize: '1rem' }}>
          {item.question}
        </span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
          style={{
            border: '1px solid rgba(137,207,244,0.3)',
            background: open ? 'rgba(137,207,244,0.1)' : 'transparent',
          }}
        >
          {open ? <Minus size={12} className="text-[#89cff4]" /> : <Plus size={12} className="text-[#89cff4]" />}
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <div style={{ padding: '0 1.75rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.1rem' }}>
              <p className="text-[#899298] leading-[1.75] text-sm">{item.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="bg-[#101416] relative overflow-hidden" style={{ paddingTop: '8rem', paddingBottom: '8rem' }}>
      <div className="section-divider" />
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <SectionHeader
          number="05"
          label="Preguntas frecuentes"
          title="Resolvemos tus dudas"
          description="Todo lo que necesitas saber antes de agendar tu valoración gratuita."
          align="center"
        />
        <div className="space-y-3">
          {DATA.map((d, i) => <Item key={d.question} item={d} index={i} />)}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VP_NEAR}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-center text-[#899298] text-sm mt-12"
        >
          ¿Más preguntas?{' '}
          <a href="#contacto" className="text-[#89cff4] hover:underline underline-offset-4 transition-all">
            Escríbenos directamente
          </a>.
        </motion.p>
      </div>
    </section>
  );
}
