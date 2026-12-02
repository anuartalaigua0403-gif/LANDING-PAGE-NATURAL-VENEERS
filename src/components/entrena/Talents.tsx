'use client'

import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'framer-motion'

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
  collage?: { src: string; alt: string }[]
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
      collage: [
        { src: '/img/training/keidy-pertuz-taller.jpg', alt: 'Keidy Pertuz trabajando una restauración cerámica en el laboratorio' },
        { src: '/img/training/keidy-pertuz-detalle.jpg', alt: 'Keidy Pertuz revisando a contraluz una carilla cerámica' },
      ],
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
  const [[index, dir], setState] = useState<[number, number]>([0, 0])
  const go = (i: number) => setState([(i + talents.length) % talents.length, i > index ? 1 : -1])
  const t = talents[index]

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80) go(index + 1)
    else if (info.offset.x > 80) go(index - 1)
  }

  return (
    <section className="py-32 px-6 bg-jet/20 border-y border-gold/10 overflow-hidden" aria-roledescription="carousel" aria-label="Conoce nuestros talentos">
      <div className="max-w-7xl mx-auto">
        {/* Encabezado + selector */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-gold" />
              <span className="font-body text-xs tracking-[0.25em] text-gold uppercase">Conoce nuestros talentos</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-cream leading-tight">
              Las manos detrás de <span className="text-gold">cada carilla</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {talents.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => go(i)}
                aria-current={i === index}
                className={`font-body text-xs tracking-widest uppercase px-4 py-2.5 border transition-colors duration-300 ${
                  i === index ? 'border-gold text-gold bg-gold/10' : 'border-gold/20 text-mist hover:border-gold/60 hover:text-gold'
                }`}
              >
                {p.name}
              </button>
            ))}
            <div className="flex items-center gap-2 ml-2">
              <button type="button" onClick={() => go(index - 1)} aria-label="Talento anterior" className="w-10 h-10 grid place-items-center border border-gold/30 text-gold hover:bg-gold/10 transition-colors">‹</button>
              <button type="button" onClick={() => go(index + 1)} aria-label="Siguiente talento" className="w-10 h-10 grid place-items-center border border-gold/30 text-gold hover:bg-gold/10 transition-colors">›</button>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={t.id}
            custom={dir}
            initial={{ opacity: 0, x: dir >= 0 ? 60 : -60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir >= 0 ? -60 : 60 }}
            transition={{ duration: 0.6, ease }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={onDragEnd}
            className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center cursor-grab active:cursor-grabbing"
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} de ${talents.length}: ${t.name}`}
          >
            {/* Retrato (con collage si aplica) */}
            <div className="relative w-full max-w-md mx-auto md:max-w-none">
              <div className="relative aspect-[2/3] w-full bg-void border border-gold/20 overflow-hidden">
                <img src={t.photo.src} alt={t.photo.alt} width={1024} height={1536} loading="lazy" draggable={false} className="w-full h-full object-cover object-center" />
                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-gold" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-gold" />
              </div>
              {t.collage?.map((c, i) => (
                <motion.div
                  key={c.src}
                  className={`absolute w-24 sm:w-36 lg:w-44 aspect-square border border-gold/40 bg-void shadow-2xl overflow-hidden ${
                    i === 0 ? '-left-3 sm:-left-8 top-[12%]' : '-left-3 sm:-left-8 bottom-[18%]'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.15, duration: 0.6, ease }}
                >
                  <img src={c.src} alt={c.alt} width={640} height={640} loading="lazy" draggable={false} className="w-full h-full object-cover" />
                </motion.div>
              ))}
              <motion.div
                className="absolute -bottom-6 -right-2 sm:-right-6 md:-right-8 bg-void border border-gold/30 p-5 backdrop-blur-sm"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] as const }}
              >
                <div className="font-display text-3xl text-gold leading-none mb-1">{t.badge.value}</div>
                <div className="font-body text-[10px] tracking-widest text-mist/60 uppercase">{t.badge.label}</div>
              </motion.div>
            </div>

            {/* Biografía */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-gold" />
                <span className="font-body text-xs tracking-[0.25em] text-gold uppercase">{t.label}</span>
              </div>
              <h3 className="font-display text-4xl md:text-5xl text-cream mb-1">{t.name}</h3>
              <p className="font-body text-sm text-gold/65 tracking-[0.15em] uppercase mb-8">{t.role}</p>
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
        </AnimatePresence>

        {/* Indicador */}
        <div className="flex justify-center gap-3 mt-16">
          {talents.map((p, i) => (
            <button key={p.id} type="button" onClick={() => go(i)} aria-label={`Ver a ${p.name}`} className={`h-[2px] transition-all duration-500 ${i === index ? 'w-12 bg-gold' : 'w-6 bg-cream/25'}`}>
              <span className="sr-only">{p.name}</span>
            </button>
          ))}
        </div>
        <p className="md:hidden text-center font-body text-[10px] tracking-widest text-mist/50 uppercase mt-4">Desliza para conocer más</p>
      </div>
    </section>
  )
}
