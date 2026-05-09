export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Metodología', href: '#metodologia' },
  { label: 'FAQ', href: '#faq' },
];

export const TEAM = [
  {
    id: 1,
    name: 'Clara Sánchez',
    title: 'Graduada en Nutrición Humana y Dietética',
    specialty: 'Especialista en Nutrigenética Deportiva',
    image: '/team/Rubia.png',
    credentials: [
      'Máster en Nutrición Deportiva y Genómica Clínica (UCM)',
      '+8 años trabajando con deportistas de alto rendimiento',
      'Certificada en interpretación de polimorfismos genéticos (SNPs)',
    ],
  },
  {
    id: 2,
    name: 'Aitana Gutiérrez',
    title: 'Licenciada en Dietética y Nutrición Clínica',
    specialty: 'Especialista en Salud Digestiva y Metabolismo',
    image: '/team/Morena.png',
    credentials: [
      'Máster en Patologías Metabólicas y Nutrición de Precisión',
      'Experta en microbiota intestinal y trastornos endocrinos',
      'Certificada en nutrigenómica por la Sociedad Española de Genética',
    ],
  },
];

export const SERVICES = [
  {
    id: 'deportivo',
    icon: '🏃',
    label: 'OPTIMIZACIÓN DE RENDIMIENTO',
    title: 'Deportivo',
    description:
      'Maximiza tu potencia y recuperación analizando tus genes de respuesta muscular y metabolismo energético.',
    profile: 'Atletas y entusiastas de alto rendimiento.',
    featured: false,
  },
  {
    id: 'preventiva',
    icon: '🫀',
    label: 'LONGEVIDAD ACTIVA',
    title: 'Salud Preventiva',
    description:
      'Identifica predisposiciones metabólicas para prevenir enfermedades crónicas mediante la nutrición personalizada.',
    profile: 'Quienes priorizan el bienestar a largo plazo.',
    featured: false,
  },
  {
    id: 'digestivo',
    icon: '🔬',
    label: 'CONTROL CLÍNICO',
    title: 'Digestivo',
    description:
      'Tratamiento de patologías digestivas con base en intolerancias genéticas, microbiota y marcadores metabólicos.',
    profile: 'Pacientes con necesidades clínicas específicas.',
    featured: false,
  },
  {
    id: 'premium',
    icon: '⬡',
    label: 'ELITE CONCIERGE',
    title: 'Premium',
    description:
      'Acompañamiento 360°, monitorización continua y los estudios genómicos más extensos disponibles en Europa.',
    profile: 'Máxima exigencia y atención totalmente personalizada.',
    featured: true,
  },
];

export const METHODOLOGY = [
  {
    step: '01',
    title: 'Valoración inicial',
    description:
      'Entrevista en profundidad para conocer tu contexto, historial clínico, objetivos y estilo de vida.',
  },
  {
    step: '02',
    title: 'Toma de muestra',
    description:
      'Proceso no invasivo mediante frotis bucal en clínica o domicilio para envío a laboratorio genómico.',
  },
  {
    step: '03',
    title: 'Orientación nutricional',
    description:
      'Sesión educativa mientras se procesan los datos para que empieces a aplicar mejoras desde el primer día.',
  },
  {
    step: '04',
    title: 'Análisis genómico',
    description:
      'Procesamiento bioinformático de más de 100 polimorfismos clave relacionados con nutrición y salud.',
  },
  {
    step: '05',
    title: 'Interpretación clínica',
    description:
      'Nuestras especialistas cruzan los datos genéticos con tus marcadores sanguíneos y objetivos personales.',
  },
  {
    step: '06',
    title: 'Plan de acción',
    description:
      'Estrategia nutricional vitalicia: qué comer, cuándo y por qué. Diseñada exclusivamente para tus genes.',
  },
];

export const FAQ = [
  {
    question: '¿Qué incluye la valoración gratuita?',
    answer:
      'La primera cita es una consulta de diagnóstico sin coste. Analizamos tus objetivos, historial y estilo de vida, y te explicamos qué programa se adapta mejor a ti. Sin presión, sin compromiso.',
  },
  {
    question: '¿Cómo se realiza la toma de muestra genética?',
    answer:
      'Es un proceso completamente no invasivo: un simple frotis bucal (hisopo en la mejilla). Rápido, indoloro y puede realizarse en nuestras instalaciones o en la comodidad de tu hogar.',
  },
  {
    question: '¿Mis datos genéticos están protegidos?',
    answer:
      'Absolutamente. Cumplimos con los estándares más estrictos del RGPD. Tus muestras son anonimizadas mediante códigos de barras y nunca se comparten con terceros sin tu consentimiento explícito.',
  },
  {
    question: '¿Cuánto tiempo tarda en estar listo mi análisis?',
    answer:
      'El análisis genómico completo se procesa en aproximadamente 3-4 semanas desde la toma de muestra. Durante ese tiempo tendrás una sesión de orientación nutricional para que empieces a ver resultados desde el primer día.',
  },
  {
    question: '¿La nutrigenética sirve para perder peso?',
    answer:
      'La pérdida de peso puede ser un resultado, pero el objetivo real es optimizar tu metabolismo, energía y salud a largo plazo. Muchos clientes mejoran su composición corporal como consecuencia de comer según su biología, no de hacer dieta.',
  },
];

export const SOCIAL_PROOF = {
  stats: [
    { value: '+500', label: 'Pacientes atendidos' },
    { value: '96%', label: 'Satisfacción clínica' },
    { value: '100+', label: 'Polimorfismos analizados' },
  ],
};
