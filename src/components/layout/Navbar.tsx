import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu]       = useState(false);
  const [active, setActive]   = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      // Active section tracking
      const sections = NAV_LINKS.map(l => document.getElementById(l.href.replace('#', '')));
      const current = sections.findLast(s => s && s.getBoundingClientRect().top <= 120);
      setActive(current ? '#' + current.id : '');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
      style={{
        background: scrolled ? 'rgba(8,18,28,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(137,207,244,0.08)', border: '1px solid rgba(137,207,244,0.2)' }}>
            <svg viewBox="0 0 36 36" width="24" height="24" fill="none">
              <path d="M18 26C12 26 8 22.4 8 18s4.5-8 10-8 10 3.6 10 8"  stroke="#89cff4" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
              <path d="M18 24c-5 0-8-2.7-8-6s3.6-6 8-6 8 2.7 8 6"        stroke="#89cff4" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
              <path d="M18 22c-4 0-6-1.8-6-4s2.7-4 6-4 6 1.8 6 4"        stroke="#89cff4" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
              <path d="M18 20c-2.2 0-4-.9-4-2s1.8-2 4-2 4 .9 4 2"        stroke="#89cff4" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
              <circle cx="18" cy="18" r="1.2" fill="#89cff4"/>
            </svg>
            {/* Pulse ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: '1px solid rgba(137,207,244,0.3)' }}
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <div>
            <p className="font-display font-black text-[1.05rem] text-white leading-none tracking-tight">
              Futur<span className="text-[#89cff4]">GEN</span>
            </p>
            <p className="text-[8px] tracking-[0.22em] text-[#89cff4]/45 uppercase font-medium mt-0.5">
              Genética Nutricional
            </p>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-sm transition-colors duration-200"
              style={{ color: active === l.href ? '#e0e3e5' : '#899298' }}
            >
              {l.label}
              {active === l.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-px bg-[#89cff4]"
                  transition={{ type: 'spring' as const, stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>


        {/* Mobile toggle */}
        <button className="md:hidden text-[#bfc8ce] hover:text-white p-1 transition-colors" onClick={() => setMenu(!menu)}>
          {menu ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28 }}
            className="md:hidden overflow-hidden"
            style={{ background: 'rgba(8,18,28,0.95)', borderTop: '1px solid rgba(255,255,255,0.05)' }}
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {NAV_LINKS.map(l => (
                <a key={l.href} href={l.href} onClick={() => setMenu(false)}
                  className="text-[#bfc8ce] hover:text-white transition-colors text-sm">
                  {l.label}
                </a>
              ))}
              <a href="#contacto" onClick={() => setMenu(false)}
                className="mt-2 bg-[#89cff4] text-[#003548] font-bold text-sm text-center py-3 rounded-xl">
                Valoración gratuita
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
