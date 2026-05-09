import { motion } from 'framer-motion';
import { Dna, FlaskConical, BrainCircuit } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { staggerContainer, staggerItem, VP } from '../../lib/motion';

const pillars = [
  { icon: Dna,          title: 'Genética como punto de partida', desc: 'Analizamos más de 100 variantes genéticas que determinan cómo tu cuerpo absorbe nutrientes, gestiona la grasa y responde al ejercicio.' },
  { icon: FlaskConical, title: 'Ciencia, no suposiciones',       desc: 'Traducimos datos moleculares en decisiones diarias concretas. Sin dietas genéricas, sin intuición, sin one-size-fits-all.' },
  { icon: BrainCircuit, title: 'Criterio clínico experto',       desc: 'Nuestras especialistas interpretan tus resultados cruzándolos con tu historial, analítica y objetivos personales.' },
];

export default function WhatIs() {
  return (
    <section className="bg-[#0b0f11] relative overflow-hidden" style={{ paddingTop: '8rem', paddingBottom: '8rem' }}>
      <div className="section-divider" />
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <SectionHeader
          number="01"
          label="¿Qué es FuturGEN?"
          title={<>No es una dieta.<br /><span className="text-gradient">Es ingeniería nutricional.</span></>}
          description="FuturGEN usa la genética como punto de partida para entender cómo tu cuerpo responde a los alimentos — y diseñar, con criterio clínico, una estrategia que funciona porque está hecha para ti."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={VP}
        >
          {pillars.map((p) => (
            <motion.div
              key={p.title}
              variants={staggerItem}
              whileHover={{ y: -6, borderColor: 'rgba(137,207,244,0.28)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="rounded-2xl group cursor-default"
              style={{ padding: '2.5rem 2rem', background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300"
                style={{ background: 'rgba(137,207,244,0.08)', border: '1px solid rgba(137,207,244,0.12)' }}>
                <p.icon size={20} className="text-[#89cff4]" />
              </div>
              <div className="w-8 h-px mb-5 group-hover:w-14 transition-all duration-500"
                style={{ background: 'linear-gradient(90deg, rgba(137,207,244,0.5), transparent)' }} />
              <h3 className="font-display font-bold text-white text-lg mb-4 leading-snug">{p.title}</h3>
              <p className="text-[#899298] leading-[1.75] text-sm">{p.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
