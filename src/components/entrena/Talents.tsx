'use client'

import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

export interface TrainingItem {
  country: string
  flag: string
  desc: string
}

interface Talent {
  id: string
  name: string
  role: string
  label: string
  photo: { src: string; alt: string }
  badge: { value: string; label: string }
  bio: ReactNode
  listTitle: string
  list: TrainingItem[]
}

function buildTalents(international: TrainingItem[]): Talent[] {
  return [
    {
      id: 'yesid',
      name: 'Yesid Guerrero',
      role: 'Ceramista Master · Fundador & Director Técnico',
      label: 'Instructor Principal',
      photo: { src: '/img/training/yesid-guerrero-retrato.jpg', alt: 'Yesid Guerrero — Director Técnico Natural Veneers' },
      badge: { value: '8+', label: 'Años de Maestría' },
      bio: (
        <>
          <p className="font-body text-mist/70 leading-relaxed mb-5">
            Con más de <strong className="text-cream font-medium">8 años de experiencia</strong> en laboratorio dental de alta estética en Colombia, Yesid Guerrero ha construido su dominio técnico visitando los centros de formación cerámica más exigentes del mundo. Su filosofía es clara:{' '}
            <em className="text-gold/80 not-italic">ningún ceramista ni odontólogo debería conformarse con resultados mediocres cuando la técnica correcta está disponible.</em>
          </p>
          <p className="font-body text-mist/70 leading-relaxed mb-5">
            Fundó Natural Veneers SAS en Barranquilla con la convicción de que Colombia puede —y debe— producir cerámica dental reconocida a nivel mundial. Hoy exporta trabajo a más de{' '}
            <strong className="text-cream font-medium">12 países</strong>, incluyendo clientes en Miami y Brasil, y replica ese mismo estándar en cada sesión de entrenamiento.
          </p>
          <p className="font-body text-mist/70 leading-relaxed mb-10">
            Sus entrenamientos son conocidos por una premisa: los cupos se agotan antes de que se abra la convocatoria pública. Porque quienes ya han pasado por sus manos, regresan y traen colegas.
          </p>
        </>
      ),
      listTitle: 'Formación & Reconocimiento Internacional',
      list: international,
    },
    {
      id: 'keidy',
      name: 'Keidy Pertuz',
      role: 'Ceramista · Directora de Operaciones',
      label: 'Ceramista Natural Veneers',
      photo: { src: '/img/training/keidy-pertuz-retrato.jpg', alt: 'Keidy Pertuz — Ceramista y Directora de Operaciones de Natural Veneers' },
      badge: { value: '8+', label: 'Años en Cerámica' },
      bio: (
        <>
          <p className="font-body text-mist/70 leading-relaxed mb-5">
            Con más de <strong className="text-cream font-medium">8 años de experiencia</strong> en el arte de la cerámica dental, Keidy Pertuz ha hecho de la estratificación su lenguaje. Su especialidad son las naturalidades:{' '}
            <em className="text-gold/80 not-italic">los matices, las translucideces y los pequeños detalles que hacen que una restauración desaparezca dentro de la sonrisa.</em>
          </p>
          <p className="font-body text-mist/70 leading-relaxed mb-5">
            Su visión femenina, perceptiva y minuciosa, le da a cada pieza un valor agregado difícil de enseñar: la sensibilidad para leer una sonrisa antes de construirla. Como Directora de Operaciones, lleva ese mismo criterio a cada caso que sale del laboratorio.
          </p>
          <p className="font-body text-mist/70 leading-relaxed mb-10">
            Esta es nuestra dedicatoria a su trayectoria: años de formación en distintas ciudades de Colombia y en Brasil, y un trabajo que ha viajado a más de{' '}
            <strong className="text-cream font-medium">7 países</strong>. Cada carilla que pasa por sus manos lleva su paciencia, su ojo y su pasión por el detalle.
          </p>
        </>
      ),
      listTitle: 'Formación & Trayectoria',
      list: [
        { country: 'Colombia', flag: '🇨🇴', desc: 'Capacitación en cerámica dental en distintas ciudades del país.' },
        { country: 'Brasil', flag: '🇧🇷', desc: 'Formación internacional en estratificación y naturalidad cerámica.' },
        { country: '+7 países', flag: '🌎', desc: 'Trabajos enviados a lo largo de su trayectoria.' },
      ],
    },
  ]
}

export default function Talents({ international }: { international: TrainingItem[] }) {
  const talents = buildTalents(international)
  const [open, setOpen] = useState<string | null>(null)
  const toggle = (id: string) => setOpen((o) => (o === id ? null : id))

  return (
    <section className="py-32 px-6 bg-jet/20 border-y border-gold/10" aria-label="Conoce nuestros talentos">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-gold" />
            <span className="font-body text-xs tracking-[0.25em] text-gold uppercase">Conoce nuestros talentos</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-cream leading-tight mb-4">
            Las manos detrás de <span className="text-gold">cada carilla</span>
          </h2>
          <p className="font-body text-mist/70 max-w-xl">Toca cada perfil para conocer su trayectoria.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          {talents.map((t, i) => {
            const isOpen = open === t.id
            const panelId = `talento-${t.id}`
            return (
              <motion.article
                key={t.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease, delay: i * 0.12 }}
              >
                <button
                  type="button"
                  onClick={() => toggle(t.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <div className="relative aspect-[4/5] w-full bg-void border border-gold/20 overflow-hidden">
                    <img
                      src={t.photo.src}
                      alt={t.photo.alt}
                      width={1024}
                      height={1536}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent" />
                    <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-gold" />
                    <div className="absolute top-5 right-5 bg-void/80 border border-gold/30 px-4 py-3 backdrop-blur-sm text-right">
                      <div className="font-display text-2xl text-gold leading-none mb-1">{t.badge.value}</div>
                      <div className="font-body text-[9px] tracking-widest text-mist/70 uppercase">{t.badge.label}</div>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                      <span className="font-body text-[10px] tracking-[0.25em] text-gold uppercase">{t.label}</span>
                      <h3 className="font-display text-3xl sm:text-4xl text-cream mt-2 mb-1">{t.name}</h3>
                      <p className="font-body text-xs sm:text-sm text-gold/75 tracking-[0.15em] uppercase">{t.role}</p>
                    </div>
                  </div>
                  <div
                    className={`flex items-center justify-between gap-4 border border-t-0 px-6 py-4 transition-colors duration-300 ${
                      isOpen ? 'border-gold bg-gold/10' : 'border-gold/30 group-hover:border-gold group-hover:bg-gold/5'
                    }`}
                  >
                    <span className="font-body text-xs tracking-[0.2em] uppercase text-gold">
                      {isOpen ? 'Ocultar trayectoria' : 'Conocer su trayectoria'}
                    </span>
                    <span className={`text-gold text-xl leading-none transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} aria-hidden>
                      +
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      key="panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                      className="overflow-hidden"
                    >
                      <div className="pt-8">
                        {t.bio}
                        <h4 className="font-body text-xs tracking-[0.2em] text-gold/55 uppercase mb-5">{t.listTitle}</h4>
                        <div className="space-y-5">
                          {t.list.map((item) => (
                            <div key={item.country} className="flex items-start gap-4 border-l-2 border-gold/20 pl-5 hover:border-gold/50 transition-colors duration-300">
                              <span className="text-2xl mt-0.5">{item.flag}</span>
                              <div>
                                <div className="font-body text-sm text-cream font-medium mb-1">{item.country}</div>
                                <div className="font-body text-xs text-mist/40 leading-relaxed">{item.desc}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
