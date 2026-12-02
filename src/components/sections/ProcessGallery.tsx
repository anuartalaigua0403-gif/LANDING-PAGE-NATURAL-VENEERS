'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, type PanInfo } from 'framer-motion'

export interface GalleryPhoto {
  src: string
  alt: string
}

const ease = [0.16, 1, 0.3, 1] as const

/**
 * Visor de fotos a pantalla completa para cada paso del proceso.
 * Flechas, teclado (← → Esc), deslizar en celular y miniaturas.
 */
export default function ProcessGallery({
  open,
  onClose,
  title,
  number,
  photos,
  labels,
  startIndex = 0,
}: {
  open: boolean
  onClose: () => void
  title: string
  number: string
  photos: GalleryPhoto[]
  labels: { close: string; prev: string; next: string; photo: string }
  /** Foto con la que se abre (por defecto la primera) */
  startIndex?: number
}) {
  const [[index, dir], setState] = useState<[number, number]>([0, 0])
  const [mounted, setMounted] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => setMounted(true), [])

  const go = useCallback(
    (step: number) => setState(([i]) => [(i + step + photos.length) % photos.length, step]),
    [photos.length],
  )

  // Al abrir: ir a la foto elegida, bloquear el scroll y enfocar "cerrar"
  useEffect(() => {
    if (!open) return
    setState([Math.min(Math.max(startIndex, 0), photos.length - 1), 0])
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => closeRef.current?.focus(), 50)
    return () => {
      document.body.style.overflow = prev
      window.clearTimeout(t)
    }
  }, [open, startIndex, photos.length])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose, go])

  // Mantener visible la miniatura activa cuando hay muchas fotos
  useEffect(() => {
    if (!open) return
    document
      .querySelector<HTMLElement>('[data-thumb-active="true"]')
      ?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [open, index])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70) go(1)
    else if (info.offset.x > 70) go(-1)
  }

  if (!mounted) return null
  const photo = photos[index]

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col bg-void/95 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${number} · ${title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
        >
          {/* Barra superior */}
          <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 sm:py-5 border-b border-gold/10" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-baseline gap-4 min-w-0">
              <span className="font-display text-3xl text-gold/60 leading-none">{number}</span>
              <div className="min-w-0">
                <p className="font-display text-xl sm:text-2xl text-cream leading-tight truncate">{title}</p>
                <p className="font-body text-[10px] tracking-[0.25em] text-mist/60 uppercase tabular-nums">
                  {labels.photo} {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                </p>
              </div>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={labels.close}
              className="shrink-0 w-11 h-11 grid place-items-center border border-gold/30 text-cream hover:border-gold hover:text-gold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>

          {/* Foto principal */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center px-4 sm:px-20 py-4" onClick={(e) => e.stopPropagation()}>
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={photo.src}
                className="relative w-full h-full cursor-grab active:cursor-grabbing"
                initial={{ opacity: 0, x: dir >= 0 ? 80 : -80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir >= 0 ? -80 : 80 }}
                transition={{ duration: 0.5, ease }}
                drag={photos.length > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={onDragEnd}
              >
                <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain pointer-events-none select-none" priority />
              </motion.div>
            </AnimatePresence>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={labels.prev}
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 grid place-items-center bg-void/70 border border-gold/30 text-gold text-2xl hover:bg-gold/10 hover:border-gold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={labels.next}
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 grid place-items-center bg-void/70 border border-gold/30 text-gold text-2xl hover:bg-gold/10 hover:border-gold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                >
                  ›
                </button>
              </>
            )}
          </div>

          {/* Pie: descripción + miniaturas */}
          <div className="px-5 sm:px-8 pb-5 sm:pb-6 pt-2" onClick={(e) => e.stopPropagation()}>
            <p className="font-body text-xs sm:text-sm text-mist/80 text-center mb-4 min-h-[1.25rem]">{photo.alt}</p>
            {photos.length > 1 && (
              <div className="overflow-x-auto pb-1">
                <div className="flex gap-2 sm:gap-3 w-max mx-auto">
                {photos.map((p, i) => (
                  <button
                    key={p.src}
                    type="button"
                    onClick={() => setState([i, i > index ? 1 : -1])}
                    aria-label={`${labels.photo} ${i + 1}`}
                    aria-current={i === index}
                    data-thumb-active={i === index}
                    className={`relative shrink-0 w-16 h-12 sm:w-20 sm:h-14 overflow-hidden border transition-all duration-300 ${
                      i === index ? 'border-gold opacity-100' : 'border-gold/15 opacity-50 hover:opacity-90'
                    }`}
                  >
                    <Image src={p.src} alt="" fill sizes="80px" className="object-cover" />
                  </button>
                ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
