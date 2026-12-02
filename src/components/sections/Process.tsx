'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useT } from '@/hooks/useLanguage'
import { ui, PROCESS_STEPS } from '@/lib/translations'
import { useLanguage } from '@/hooks/useLanguage'
import ProcessGallery from './ProcessGallery'

export default function Process() {
  const T = useT()
  const { lang } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [openStep, setOpenStep] = useState<number | null>(null)
  const es = lang === 'es'
  const labels = es
    ? { close: 'Cerrar galería', prev: 'Foto anterior', next: 'Foto siguiente', photo: 'Foto', view: 'Ver galería', photos: 'fotos' }
    : { close: 'Close gallery', prev: 'Previous photo', next: 'Next photo', photo: 'Photo', view: 'View gallery', photos: 'photos' }

  return (
    <section id="process" className="py-32 px-6 bg-jet">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-px bg-gold" />
            <span className="font-body text-xs tracking-[0.25em] text-gold uppercase">
              {T(ui.process.sectionLabel)}
            </span>
            <div className="w-8 h-px bg-gold" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl md:text-7xl text-cream"
          >
            {T(ui.process.title)}{' '}
            <span className="text-gold">{T(ui.process.title2)}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="font-body text-base text-mist/60 max-w-md mx-auto mt-6"
          >
            {T(ui.process.subtitle)}
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROCESS_STEPS.map((step, i) => {
            const title = lang === 'es' ? step.titleEs : step.titleEn
            const desc = lang === 'es' ? step.descEs : step.descEn
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Connector line */}
                {i < PROCESS_STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-24 left-full w-8 h-px bg-gold/20 z-10" />
                )}

                {/* Image (abre la galería del paso) */}
                <button
                  type="button"
                  onClick={() => setOpenStep(i)}
                  aria-haspopup="dialog"
                  aria-label={`${labels.view}: ${title}`}
                  className="group relative block w-full h-52 mb-6 overflow-hidden text-left cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <Image
                    src={step.image}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    style={step.focus ? { objectPosition: step.focus } : undefined}
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgba(13,13,13,0.75) 0%, rgba(13,13,13,0.15) 35%, rgba(13,13,13,0) 60%)' }}
                  />
                  <div className="absolute bottom-4 left-4 font-display text-5xl text-gold/40 font-bold">
                    {step.number}
                  </div>
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-void/75 border border-gold/40 px-3 py-1.5 backdrop-blur-sm font-body text-[10px] tracking-[0.2em] uppercase text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-void">
                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                      <rect x="0.75" y="2.75" width="8.5" height="8.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                      <path d="M3 0.75h8.25V9" fill="none" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                    {(step.gallery?.length ?? 1)} {labels.photos}
                  </span>
                </button>

                <div className="w-8 h-px bg-gold mb-4" />
                <h3 className="font-display text-2xl text-cream mb-3">{title}</h3>
                <p className="font-body text-sm text-mist/60 leading-relaxed">{desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>

      {PROCESS_STEPS.map((step, i) => {
        const title = es ? step.titleEs : step.titleEn
        const photos = (step.gallery ?? [{ src: step.image, altEs: step.titleEs, altEn: step.titleEn }]).map((g) => ({
          src: g.src,
          alt: es ? g.altEs : g.altEn,
        }))
        return (
          <ProcessGallery
            key={step.number}
            open={openStep === i}
            onClose={() => setOpenStep(null)}
            title={title}
            number={step.number}
            photos={photos}
            labels={labels}
          />
        )
      })}
    </section>
  )
}
