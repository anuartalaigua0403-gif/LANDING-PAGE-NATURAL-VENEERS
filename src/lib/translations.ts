import type { Lang, Product, ProcessStep, FAQItem, Testimonial } from '@/types'

export const ui = {
  nav: {
    products: { es: 'Productos', en: 'Products' },
    process: { es: 'Proceso', en: 'Process' },
    results: { es: 'Resultados', en: 'Results' },
    about: { es: 'Nosotros', en: 'About' },
    contact: { es: 'Contacto', en: 'Contact' },
    training: { es: 'Formación', en: 'Training' },
    academy: { es: 'Academia Virtual', en: 'Virtual Academy' },
  },
  hero: {
    badge: { es: 'Laboratorio Dental Premium', en: 'Premium Dental Laboratory' },
    title1: { es: 'Arte en Cada', en: 'Art in Every' },
    title2: { es: 'Carilla', en: 'Veneer' },
    subtitle: {
      es: 'Fabricamos carillas dentales de porcelana ultra-fina para clínicos que no aceptan compromisos en estética.',
      en: 'We craft ultra-thin porcelain veneers for clinicians who accept no compromises in aesthetics.',
    },
    cta1: { es: 'Ver Productos', en: 'View Products' },
    cta2: { es: 'WhatsApp', en: 'WhatsApp' },
    scroll: { es: 'Desplazar', en: 'Scroll' },
  },
  marquee: {
    items: {
      es: ['Carillas Estratificadas','Carillas Maquilladas','Feldespato Puro','Precisión Microscópica','Estética Máxima','Laboratorio Premium','Colombia'],
      en: ['Layered Veneers','Stained Veneers','Pure Feldspar','Microscopic Precision','Maximum Aesthetics','Premium Laboratory','Colombia'],
    },
  },
  products: {
    sectionLabel: { es: 'Nuestros Productos', en: 'Our Products' },
    title: { es: 'Maestría en Porcelana', en: 'Mastery in Porcelain' },
    subtitle: {
      es: 'Tres líneas de carillas diseñadas para cada caso clínico.',
      en: 'Three veneer lines designed for every clinical case.',
    },
  },
  process: {
    sectionLabel: { es: 'Nuestro Proceso', en: 'Our Process' },
    title: { es: 'Del Diseño a la', en: 'From Design to' },
    title2: { es: 'Perfección', en: 'Perfection' },
    subtitle: {
      es: 'Tres etapas que garantizan resultados excepcionales en cada caso.',
      en: 'Three stages that guarantee exceptional results in every case.',
    },
  },
  results: {
    sectionLabel: { es: 'Resultados Reales', en: 'Real Results' },
    title: { es: 'Sonrisas que', en: 'Smiles That' },
    title2: { es: 'Hablan por Sí Solas', en: 'Speak for Themselves' },
    dragHint: { es: 'Arrastra para comparar', en: 'Drag to compare' },
  },
  stats: {
    items: {
      es: [
        { value: '8+', label: 'Años de Experiencia' },
        { value: '2.400+', label: 'Carillas Fabricadas' },
        { value: '98%', label: 'Satisfacción Clínica' },
        { value: '12+', label: 'Países Exportados' },
      ],
      en: [
        { value: '8+', label: 'Years of Experience' },
        { value: '2,400+', label: 'Veneers Crafted' },
        { value: '98%', label: 'Clinical Satisfaction' },
        { value: '12+', label: 'Export Countries' },
      ],
    },
  },
  testimonials: {
    sectionLabel: { es: 'Testimonios', en: 'Testimonials' },
    title: { es: 'Lo que Dicen', en: 'What They Say' },
    title2: { es: 'Nuestros Clínicos', en: 'Our Clinicians' },
    subtitle: {
      es: 'La confianza de los mejores especialistas respalda cada carilla que fabricamos.',
      en: 'The trust of the finest specialists backs every veneer we craft.',
    },
  },
  about: {
    sectionLabel: { es: 'Quiénes Somos', en: 'About Us' },
    title: { es: 'Pasión por la', en: 'Passion for' },
    title2: { es: 'Excelencia Dental', en: 'Dental Excellence' },
    description: {
      es: 'Natural Veneers nació de la convicción de que cada paciente merece una sonrisa perfecta. Nuestro equipo de ceramistas certificados combina técnica artesanal con tecnología de precisión para fabricar carillas que superan las expectativas más exigentes.',
      en: 'Natural Veneers was born from the conviction that every patient deserves a perfect smile. Our team of certified ceramists combines artisan technique with precision technology to craft veneers that exceed the most demanding expectations.',
    },
    description2: {
      es: 'Trabajamos exclusivamente con clínicos que comparten nuestra filosofía: cero compromisos en calidad, máxima atención al detalle, y resultados que transforman vidas.',
      en: 'We work exclusively with clinicians who share our philosophy: zero compromises in quality, maximum attention to detail, and results that transform lives.',
    },
    teamLabel: { es: 'Nuestro Equipo', en: 'Our Team' },
    teamCaption: { es: 'Equipo técnico', en: 'Technical team' },
    teamAlt: { es: 'Técnico dental del equipo de Natural Veneers en el laboratorio', en: 'Natural Veneers dental technician in the laboratory' },
    teamGoTo: { es: 'Ver foto', en: 'Show photo' },
    teamPause: { es: 'Pausar carrusel', en: 'Pause carousel' },
    teamPlay: { es: 'Reanudar carrusel', en: 'Play carousel' },
  },
  faq: {
    sectionLabel: { es: 'Preguntas Frecuentes', en: 'FAQ' },
    title: { es: 'Todo lo que Necesitas', en: 'Everything You Need' },
    title2: { es: 'Saber', en: 'to Know' },
  },
  cta: {
    badge: { es: 'Empieza Ahora', en: 'Start Now' },
    title: { es: 'Eleva tu Clínica al', en: 'Elevate Your Practice to the' },
    title2: { es: 'Siguiente Nivel', en: 'Next Level' },
    subtitle: {
      es: 'Contacta a nuestro equipo y descubre cómo podemos transformar los casos de tus pacientes con carillas de clase mundial.',
      en: "Contact our team and discover how we can transform your patients' cases with world-class veneers.",
    },
    whatsapp: { es: 'Escribir por WhatsApp', en: 'Message on WhatsApp' },
    form: {
      consent: {
        es: 'Autorizo a NATURAL VENEERS S.A.S. a tratar mis datos personales para atender mi solicitud y contactarme, conforme a la',
        en: 'I authorize NATURAL VENEERS S.A.S. to process my personal data to handle my request and contact me, in accordance with the',
      },
      consentLink: { es: 'Política de Tratamiento de Datos', en: 'Personal Data Policy (Spanish)' },
      name: { es: 'Nombre completo', en: 'Full name' },
      email: { es: 'Correo electrónico', en: 'Email address' },
      phone: { es: 'Teléfono (opcional)', en: 'Phone (optional)' },
      message: { es: 'Cuéntanos sobre tu caso', en: 'Tell us about your case' },
      submit: { es: 'Enviar Mensaje', en: 'Send Message' },
      sending: { es: 'Enviando...', en: 'Sending...' },
      success: { es: 'Mensaje enviado. Te contactamos pronto.', en: "Message sent. We'll contact you soon." },
      error: { es: 'Error al enviar. Intenta de nuevo.', en: 'Failed to send. Please try again.' },
    },
  },
  footer: {
    tagline: { es: 'Arte en porcelana. Excelencia en cada detalle.', en: 'Art in porcelain. Excellence in every detail.' },
    rights: { es: 'Todos los derechos reservados.', en: 'All rights reserved.' },
    location: { es: 'Colombia', en: 'Colombia' },
    igLabel: { es: 'Síguenos', en: 'Follow us' },
    igTitle: { es: 'Conócenos en Instagram', en: 'Get to know us on Instagram' },
    igText: {
      es: 'Casos reales, procesos y el día a día de nuestro laboratorio. Te invitamos a conocernos.',
      en: 'Real cases, our process and everyday life in our lab. Come and get to know us.',
    },
    privacy: { es: 'Política de privacidad', en: 'Privacy policy' },
    cookies: { es: 'Política de cookies', en: 'Cookie policy' },
    terms: { es: 'Términos y condiciones', en: 'Terms and conditions' },
    cookiePrefs: { es: 'Preferencias de cookies', en: 'Cookie preferences' },
  },
  sponsors: {
    label: { es: 'Marcas con las que trabajamos', en: 'Brands we work with' },
  },
  cookies: {
    title: { es: 'Tu privacidad', en: 'Your privacy' },
    text: {
      es: 'Usamos solo el almacenamiento técnico necesario para que el sitio funcione. Si en el futuro activamos herramientas de medición o publicidad, solo se cargarán con tu permiso.',
      en: 'We only use the technical storage needed for the site to work. If we add analytics or advertising tools in the future, they will only load with your permission.',
    },
    policy: { es: 'Política de cookies', en: 'Cookie policy' },
    privacy: { es: 'Privacidad', en: 'Privacy' },
    acceptAll: { es: 'Aceptar todas', en: 'Accept all' },
    rejectAll: { es: 'Solo necesarias', en: 'Necessary only' },
    configure: { es: 'Configurar', en: 'Customize' },
    save: { es: 'Guardar preferencias', en: 'Save preferences' },
    necessary: { es: 'Necesarias (siempre activas)', en: 'Necessary (always on)' },
    necessaryDesc: {
      es: 'Permiten el funcionamiento básico y recuerdan tu decisión sobre cookies.',
      en: 'Enable basic operation and remember your cookie choice.',
    },
    analytics: { es: 'Analíticas', en: 'Analytics' },
    analyticsDesc: {
      es: 'Medición anónima de visitas para mejorar el sitio. Hoy no están en uso.',
      en: 'Anonymous visit measurement to improve the site. Not in use today.',
    },
    marketing: { es: 'Marketing', en: 'Marketing' },
    marketingDesc: {
      es: 'Medición de campañas en redes sociales. Hoy no están en uso.',
      en: 'Social media campaign measurement. Not in use today.',
    },
  },
} as const

export function t<T>(obj: { es: T; en: T }, lang: Lang): T {
  return obj[lang]
}

export const PRODUCTS: Product[] = [
  {
    id: 'estratificadas',
    image: '/img/estratificadas-portada.jpg',
    titleEs: 'Carillas Estratificadas',
    titleEn: 'Layered Veneers',
    descEs: 'Máxima translucidez y naturalidad. Capas de porcelana aplicadas manualmente para mimetizar el esmalte dental.',
    descEn: 'Maximum translucency and naturalness. Manually applied porcelain layers that mimic tooth enamel.',
    tag: 'Premium',
  },
  {
    id: 'maquilladas',
    image: '/img/maquilladas.jpg',
    titleEs: 'Carillas Maquilladas',
    titleEn: 'Stained Veneers',
    descEs: 'Caracterizadas con maquillaje cerámico en superficie para lograr color, profundidad y naturalidad.',
    descEn: 'Characterized with surface ceramic stains to achieve color, depth and a natural look.',
    tag: 'Caracterizadas',
  },
  {
    id: 'feldespato',
    image: '/img/feldespato-portada.jpg',
    titleEs: 'Feldespato Puro',
    titleEn: 'Pure Feldspar',
    descEs: 'La porcelana más cercana al diente natural. Ultra-finas, hasta 0.3mm de grosor.',
    descEn: 'The porcelain closest to the natural tooth. Ultra-thin, down to 0.3mm thickness.',
    tag: 'Ultra-Fino',
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    titleEs: 'Diseño Digital',
    titleEn: 'Digital Design',
    descEs: 'Analizamos el caso clínico con software de diseño de sonrisa. Cada caso es único.',
    descEn: 'We analyze the clinical case with smile design software. Every case is unique.',
    image: '/img/diseno-digital-3d.jpg',
    focus: '50% 35%',
    gallery: [
      { src: '/img/diseno-digital-3d.jpg', altEs: 'Diseño digital 3D de la sonrisa', altEn: '3D digital smile design' },
      { src: '/img/diseno-digital.jpg', altEs: 'Diseño CAD de la rehabilitación sobre el modelo digital', altEn: 'CAD design of the restoration on the digital model' },
    ],
  },
  {
    number: '02',
    titleEs: 'Estratificación',
    titleEn: 'Stratification',
    descEs: 'Nuestros ceramistas aplican cada capa de porcelana bajo magnificación microscópica.',
    descEn: 'Our ceramists apply each porcelain layer under microscopic magnification.',
    image: '/img/estratificacion.jpg',
    focus: '50% 40%',
    gallery: [
      { src: '/img/estratificacion.jpg', altEs: 'Estratificación de porcelana capa por capa', altEn: 'Layer-by-layer porcelain stratification' },
      { src: '/img/proceso-2.jpg', altEs: 'Mapeo de color sobre el modelo antes de estratificar', altEn: 'Color mapping on the model before layering' },
      { src: '/img/proceso-3.jpg', altEs: 'Pincel con porcelana para la estratificación', altEn: 'Brush loaded with porcelain for layering' },
    ],
  },
  {
    number: '03',
    titleEs: 'Control Final',
    titleEn: 'Final QC',
    descEs: 'Revisión exhaustiva de morfología, color y translucidez antes de despacho.',
    descEn: 'Exhaustive review of morphology, color, and translucency before dispatch.',
    image: '/img/control-final.jpg',
    focus: '50% 55%',
    gallery: [
      { src: '/img/control-calidad-1.jpg', altEs: 'Control de calidad: ajuste final de la restauración', altEn: 'Quality control: final adjustment of the restoration' },
      { src: '/img/control-calidad-2.jpg', altEs: 'Revisión de morfología y translucidez bajo luz controlada', altEn: 'Morphology and translucency check under controlled light' },
      { src: '/img/control-calidad-3.jpg', altEs: 'Inspección a contraluz de la carilla cerámica', altEn: 'Backlit inspection of the ceramic veneer' },
      { src: '/img/control-final.jpg', altEs: 'Control final en el laboratorio Natural Veneers', altEn: 'Final check at the Natural Veneers lab' },
    ],
  },
]

export const FAQ_ITEMS: FAQItem[] = [
  {
    questionEs: '¿Cuál es el tiempo de entrega?',
    questionEn: 'What is the turnaround time?',
    answerEs: 'El tiempo de entrega es de 2 a 5 días hábiles desde la recepción del caso, según el grado de complejidad y el cronograma acordado.',
    answerEn: 'Turnaround time is 2 to 5 business days from case receipt, depending on the complexity of the case and the agreed schedule.',
  },
  {
    questionEs: '¿Trabajan con clínicos fuera de Colombia?',
    questionEn: 'Do you work with clinicians outside Colombia?',
    answerEs: 'Sí, exportamos a más de 12 países. Tenemos experiencia en envíos internacionales con embalaje especializado y seguro para trabajo dental.',
    answerEn: 'Yes, we export to over 12 countries. We have experience in international shipping with specialized packaging and dental work insurance.',
  },
  {
    questionEs: '¿Qué información necesitan para iniciar un caso?',
    questionEn: 'What information do you need to start a case?',
    answerEs: 'Necesitamos: fotos clínicas (frontal, lateral, oclusal), guía de color, modelo de estudio o STL digital, y el diseño de sonrisa si ya lo tienen. Les enviamos nuestro formulario de solicitud por WhatsApp.',
    answerEn: "We need: clinical photos (frontal, lateral, occlusal), shade guide, study model or digital STL, and smile design if already done. We'll send our order form via WhatsApp.",
  },
  {
    questionEs: '¿Qué garantía ofrecen?',
    questionEn: 'What warranty do you offer?',
    answerEs: 'Garantizamos el ajuste y la estética de cada carilla. Si hay algún problema de adaptación en el Try-In, hacemos los ajustes necesarios sin costo adicional.',
    answerEn: "We guarantee the fit and aesthetics of every veneer. If there's any adaptation issue at Try-In, we make the necessary adjustments at no extra cost.",
  },
  {
    questionEs: '¿Utilizan materiales certificados?',
    questionEn: 'Do you use certified materials?',
    answerEs: 'Trabajamos exclusivamente con porcelanas de casas internacionales certificadas (VITA, Ivoclar, GC) con trazabilidad completa por lote.',
    answerEn: 'We work exclusively with porcelains from certified international brands (VITA, Ivoclar, GC) with complete batch traceability.',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Dr. Carolina Méndez',
    roleEs: 'Especialista en Estética Dental',
    roleEn: 'Dental Aesthetics Specialist',
    city: 'Bogotá, Colombia',
    quoteEs: 'Trabajar con Natural Veneers cambió completamente la calidad de mis casos. La translucidez de las carillas estratificadas es simplemente insuperable.',
    quoteEn: 'Working with Natural Veneers completely changed the quality of my cases. The translucency of the layered veneers is simply unmatched.',
    rating: 5,
  },
  {
    name: 'Dr. Andrés Villareal',
    roleEs: 'Prostodoncista Certificado',
    roleEn: 'Certified Prosthodontist',
    city: 'Medellín, Colombia',
    quoteEs: 'El servicio express de 7 días me ha salvado en casos urgentes. Calidad constante, comunicación perfecta y resultados que mis pacientes aman.',
    quoteEn: 'The 7-day express service has saved me on urgent cases. Consistent quality, perfect communication, and results my patients love.',
    rating: 5,
  },
  {
    name: 'Dra. María Fernanda Cruz',
    roleEs: 'Odontóloga Rehabilitadora',
    roleEn: 'Restorative Dentist',
    city: 'Ciudad de México, México',
    quoteEs: 'Recibo mis pedidos desde Colombia sin ningún problema. El embalaje protege perfectamente y cada carilla llega lista para cementar.',
    quoteEn: 'I receive my orders from Colombia without any issue. The packaging protects perfectly and every veneer arrives ready to cement.',
    rating: 5,
  },
]
