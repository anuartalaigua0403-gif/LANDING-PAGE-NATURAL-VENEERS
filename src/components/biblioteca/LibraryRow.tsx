'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { LibraryPhoto } from '@/lib/biblioteca'

/**
 * Franja horizontal de fotos que avanza sola (en bucle), se detiene al pasar
 * el mouse o tocarla, se puede deslizar a mano y tiene flechas.
 * Al tocar una foto se llama onOpen(índice) para ampliarla.
 */
export default function LibraryRow({
  photos,
  title,
  work,
  viewLabel,
  paused: pausedExternally,
  onOpen,
  labels,
}: {
  photos: LibraryPhoto[]
  title: string
  work: string
  viewLabel: string
  paused: boolean
  onOpen: (index: number) => void
  labels: { prev: string; next: string }
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState(false)
  const [focusWithin, setFocusWithin] = useState(false)
  const [touchHold, setTouchHold] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(false)
  const touchTimer = useRef<number | undefined>(undefined)

  // Copias para que el bucle no deje huecos aunque haya pocas fotos
  const reps = photos.length < 6 ? 4 : 2
  const items = Array.from({ length: reps }, (_, r) => photos.map((p, i) => ({ ...p, i, r }))).flat()

  const running = !hover && !focusWithin && !touchHold && visible && !reduced && !pausedExternally

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.1,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Ancho de una tanda de fotos (distancia hasta la primera copia)
  const setWidth = () => {
    const el = scroller.current
    if (!el) return 0
    const first = el.querySelector<HTMLElement>('[data-row-item="0"]')
    const copy = el.querySelector<HTMLElement>(`[data-row-item="${photos.length}"]`)
    return first && copy ? copy.offsetLeft - first.offsetLeft : 0
  }

  // Mantiene el scroll dentro de la tanda central para que el bucle sea continuo
  const wrap = (pos: number) => {
    const w = setWidth()
    if (!w) return pos
    if (pos >= w) return pos - w
    if (pos < 0) return pos + w
    return pos
  }

  useEffect(() => {
    if (!running) return
    const el = scroller.current
    if (!el) return
    let pos = el.scrollLeft
    let last = performance.now()
    let raf = 0
    const speed = 28 // px por segundo
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64)
      last = now
      // Si el usuario movió la franja, continuar desde ahí
      if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft
      pos = wrap(pos + (speed * dt) / 1000)
      el.scrollLeft = pos
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, photos.length])

  // Al deslizar a mano también se mantiene el bucle
  const onScroll = () => {
    const el = scroller.current
    if (!el || running) return
    const w = setWidth()
    if (!w) return
    // Solo recolocar cerca de los extremos reales (el usuario está deslizando a mano)
    if (el.scrollLeft < 2) el.scrollLeft += w
    else if (el.scrollLeft + el.clientWidth > el.scrollWidth - 2) el.scrollLeft -= w
  }

  const step = (dir: 1 | -1) => {
    const el = scroller.current
    if (!el) return
    const amount = el.clientWidth * 0.7
    const w = setWidth()
    // Saltar a una copia equivalente para que las flechas nunca choquen con el borde
    if (w && dir < 0 && el.scrollLeft < amount) el.scrollLeft += w
    if (w && dir > 0 && el.scrollLeft + amount > w * (reps - 1)) el.scrollLeft -= w
    el.scrollBy({ left: dir * amount, behavior: reduced ? 'auto' : 'smooth' })
  }

  const holdForTouch = () => {
    setTouchHold(true)
    window.clearTimeout(touchTimer.current)
  }
  const releaseTouch = () => {
    window.clearTimeout(touchTimer.current)
    touchTimer.current = window.setTimeout(() => setTouchHold(false), 3500)
  }
  useEffect(() => () => window.clearTimeout(touchTimer.current), [])

  const arrow =
    'absolute top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 grid place-items-center bg-void/75 border border-gold/30 text-gold text-2xl backdrop-blur-sm hover:bg-gold hover:text-void hover:border-gold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold'

  return (
    <div
      className="relative"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusWithin(false)
      }}
    >
      {/* Desvanecido en los bordes */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 z-10 bg-gradient-to-r from-void to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 z-10 bg-gradient-to-l from-void to-transparent" />

      <button type="button" onClick={() => step(-1)} aria-label={labels.prev} className={`${arrow} left-1 sm:left-3`}>
        ‹
      </button>
      <button type="button" onClick={() => step(1)} aria-label={labels.next} className={`${arrow} right-1 sm:right-3`}>
        ›
      </button>

      <div
        ref={scroller}
        onScroll={onScroll}
        onTouchStart={holdForTouch}
        onTouchEnd={releaseTouch}
        onTouchCancel={releaseTouch}
        className="flex gap-3 sm:gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((p, k) => {
          const copy = p.r > 0
          return (
            <button
              key={`${p.src}-${p.r}`}
              type="button"
              data-row-item={k}
              onClick={() => onOpen(p.i)}
              aria-haspopup="dialog"
              aria-label={`${viewLabel}: ${title} — ${work} ${p.i + 1}`}
              aria-hidden={copy || undefined}
              tabIndex={copy ? -1 : 0}
              style={{ aspectRatio: `${p.w} / ${p.h}` }}
              className="group relative shrink-0 h-64 sm:h-80 lg:h-[26rem] overflow-hidden border border-gold/10 hover:border-gold/50 bg-jet cursor-zoom-in transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold"
            >
              <Image
                src={p.src}
                alt={copy ? '' : `${title} — ${work} ${p.i + 1}`}
                fill
                sizes="(max-width: 640px) 60vw, 420px"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-body text-[10px] tracking-[0.2em] text-cream/90 uppercase tabular-nums opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span>
                  {String(p.i + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                </span>
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                  <path d="M8.5 1.5h4v4M5.5 12.5h-4v-4M12.5 1.5L8 6M1.5 12.5L6 8" fill="none" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
