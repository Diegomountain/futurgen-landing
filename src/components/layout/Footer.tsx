import { NAV_LINKS } from '../../data';

export default function Footer() {
  return (
    <footer className="bg-[#0b0f11] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 lg:px-12" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#101416] border border-[#89cff4]/25 flex items-center justify-center">
                <svg viewBox="0 0 40 40" width="28" height="28" fill="none">
                  <circle cx="20" cy="20" r="18" stroke="#89cff4" strokeWidth="0.8" />
                  <path d="M20 28C14 28 10 24.4 10 20s4.5-8 10-8 10 3.6 10 8" stroke="#89cff4" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                  <path d="M20 26c-5 0-8-2.7-8-6s3.6-6 8-6 8 2.7 8 6" stroke="#89cff4" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                  <path d="M20 24c-4 0-6-1.8-6-4s2.7-4 6-4 6 1.8 6 4" stroke="#89cff4" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                  <path d="M20 22c-2.2 0-4-.9-4-2s1.8-2 4-2 4 .9 4 2" stroke="#89cff4" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                  <circle cx="20" cy="20" r="1.2" fill="#89cff4" />
                </svg>
              </div>
              <div>
                <span className="font-display font-bold text-base text-white">Futur<span className="text-[#89cff4]">GEN</span></span>
                <p className="text-[8px] tracking-[0.2em] text-[#89cff4]/45 uppercase -mt-0.5">Genética Nutricional</p>
              </div>
            </div>
            <p className="text-[#899298] leading-relaxed max-w-xs">
              Nutrición de precisión basada en genética para el bienestar y el alto rendimiento.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-10">
            <div>
              <p className="text-[10px] tracking-[0.2em] font-bold text-[#89cff4] uppercase mb-6">Navegación</p>
              <ul className="space-y-3">
                {NAV_LINKS.map(l => (
                  <li key={l.href}><a href={l.href} className="text-sm text-[#899298] hover:text-white transition-colors">{l.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] font-bold text-[#89cff4] uppercase mb-6">Legal</p>
              <ul className="space-y-3">
                {['Aviso Legal', 'Privacidad', 'Cookies', 'RGPD'].map(i => (
                  <li key={i}><a href="#" className="text-sm text-[#899298] hover:text-white transition-colors">{i}</a></li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <p className="text-[10px] tracking-[0.2em] font-bold text-[#89cff4] uppercase mb-6">Newsletter científica</p>
            <p className="text-sm text-[#899298] mb-6 leading-relaxed">Artículos sobre nutrigenética, longevidad y rendimiento. Sin spam.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="tu@email.com"
                className="flex-1 bg-[#1d2022] border border-[#40484d]/45 focus:border-[#89cff4]/45 outline-none rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#40484d] transition-colors"
              />
              <button className="bg-[#89cff4] text-[#003548] text-sm font-bold px-4 rounded-lg hover:brightness-110 transition-all cursor-pointer">→</button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[#40484d]">© 2025 FuturGEN · Todos los derechos reservados.</p>
          <p className="text-xs text-[#40484d]">Hecho con rigor científico y tecnología de precisión.</p>
        </div>
      </div>
    </footer>
  );
}
