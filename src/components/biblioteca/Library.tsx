'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/hooks/useLanguage'
import { LIBRARY, type LibrarySection } from '@/lib/biblioteca'
import ProcessGallery from '@/components/sections/ProcessGallery'

const ease = [0.16, 1, 0.3, 1] as const

type Opened = { section: LibrarySection['id']; index: number } | null

export default function Library() {
  const { lang } = useLanguage()
  const es = lang === 'es'
  const [opened, setOpened] = useState<Opened>(null)
  const [active, setActive] = useState<LibrarySection['id']>(LIBRARY[0].id)

  const L = es
    ? {
        label: 'Natural Veneers · Portafolio',
        title: 'Biblioteca de trabajos',
        subtitle: 'Casos reales salidos de nuestro laboratorio, organizados por tipo de carilla. Toca cualquier foto para verla en grande.',
        photos: 'fotos',
        back: 'Volver al inicio',
        nav: 'Secciones de la biblioteca',
        gallery: { close: 'Cerrar galería', prev: 'Foto anterior', next: 'Foto siguiente', photo: 'Foto' },
        view: 'Ampliar foto',
        work: 'trabajo',
      }
    : {
        label: 'Natural Veneers · Portfolio',
        title: 'Work library',
        subtitle: 'Real cases from our lab, organized by veneer type. Tap any photo to see it full size.',
        photos: 'photos',
        back: 'Back to home',
        nav: 'Library sections',
        gallery: { close: 'Close gallery', prev: 'Previous photo', next: 'Next photo', photo: 'Photo' },
        view: 'Enlarge photo',
        work: 'case',
      }

  // Si se llega con #estratificadas / #maquilladas / #feldespato, ir a esa sección
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!LIBRARY.some((s) => s.id === id)) return
    setActive(id as LibrarySection['id'])
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 400)
    return () => window.clearTimeout(t)
  }, [])

  // Resaltar en el menú la sección visible
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id as LibrarySection['id'])
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    LIBRARY.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  const goTo = (id: LibrarySection['id']) => {
    setActive(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <div className="bg-void min-h-screen">
      {/* Encabezado */}
      <header className="pt-40 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-px bg-gold" />
            <span className="font-body text-xs tracking-[0.25em] text-gold uppercase">{L.label}</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.08 }}
            className="font-display text-5xl md:text-7xl text-cream leading-[1.05] mb-6"
          >
            {L.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-body text-base text-mist/60 max-w-xl"
          >
            {L.subtitle}
          </motion.p>
        </div>
      </header>

      {/* Menú de secciones (fijo al hacer scroll) */}
      <nav aria-label={L.nav} className="sticky top-16 z-30 bg-void/85 backdrop-blur-xl border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-6 flex gap-2 sm:gap-8 overflow-x-auto">
          {LIBRARY.map((s) => {
            const isActive = active === s.id
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(s.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`relative shrink-0 py-4 font-body text-[11px] sm:text-xs tracking-[0.2em] uppercase transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${
                  isActive ? 'text-gold' : 'text-mist/60 hover:text-cream'
                }`}
              >
                <span className="text-gold/50 mr-2">{s.num}</span>
                {es ? s.titleEs : s.titleEn}
                <span
                  className={`absolute left-0 right-0 -bottom-px h-px bg-gold transition-transform duration-500 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            )
          })}
        </div>
      </nav>

      {/* Secciones */}
      {LIBRARY.map((s) => {
        const title = es ? s.titleEs : s.titleEn
        return (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-32 py-20 px-6 border-b border-gold/10 last:border-b-0">
            <div className="max-w-7xl mx-auto">
              <div className="grid md:grid-cols-[1fr_auto] gap-6 items-end mb-12">
                <div>
                  <div className="flex items-baseline gap-4 mb-4">
                    <span className="font-display text-4xl text-gold/40 leading-none">{s.num}</span>
                    <span className="px-3 py-1 bg-gold/10 border border-gold/20 font-body text-[10px] tracking-widest text-gold uppercase">
                      {es ? s.tagEs : s.tagEn}
                    </span>
                  </div>
                  <h2 id={`${s.id}-title`} className="font-display text-4xl md:text-5xl text-cream mb-4">
                    {title}
                  </h2>
                  <p className="font-body text-sm md:text-base text-mist/60 max-w-xl leading-relaxed">{es ? s.descEs : s.descEn}</p>
                </div>
                <p className="font-body text-xs tracking-[0.2em] text-mist/50 uppercase tabular-nums">
                  {String(s.photos.length).padStart(2, '0')} {L.photos}
                </p>
              </div>

              <div className="columns-2 lg:columns-3 gap-3 sm:gap-4">
                {s.photos.map((p, i) => (
                  <motion.button
                    key={p.src}
                    type="button"
                    onClick={() => setOpened({ section: s.id, index: i })}
                    aria-haspopup="dialog"
                    aria-label={`${L.view}: ${title} — ${L.work} ${i + 1}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.7, ease, delay: (i % 3) * 0.06 }}
                    className="group relative block w-full mb-3 sm:mb-4 break-inside-avoid overflow-hidden border border-gold/10 hover:border-gold/40 bg-jet cursor-zoom-in transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <Image
                      src={p.src}
                      alt={`${title} — ${L.work} ${i + 1}`}
                      width={p.w}
                      height={p.h}
                      sizes="(max-width: 1024px) 50vw, 33vw"
                      className="w-full h-auto transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="absolute bottom-3 left-3 font-body text-[10px] tracking-[0.2em] text-cream/90 uppercase tabular-nums opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {String(i + 1).padStart(2, '0')} / {String(s.photos.length).padStart(2, '0')}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </section>
        )
      })}

      <div className="py-16 px-6 text-center">
        <Link
          href="/#products"
          className="inline-block font-body text-xs font-semibold tracking-widest uppercase px-6 py-3 border border-gold/40 text-gold hover:bg-gold hover:text-void transition-colors duration-300"
        >
          {L.back}
        </Link>
      </div>

      {LIBRARY.map((s) => {
        const title = es ? s.titleEs : s.titleEn
        return (
          <ProcessGallery
            key={s.id}
            open={opened?.section === s.id}
            onClose={() => setOpened(null)}
            title={title}
            number={s.num}
            startIndex={opened?.section === s.id ? opened.index : 0}
            photos={s.photos.map((p, i) => ({ src: p.src, alt: `${title} — ${L.work} ${i + 1}` }))}
            labels={L.gallery}
          />
        )
      })}
    </div>
  )
}
