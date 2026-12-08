import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { BRAND } from '../data/thofData'

const FOOTER_LINKS = [
  { label: 'Collection', to: '/collection', external: false },
  { label: 'Story', to: '/story', external: false },
  { label: 'Process', to: '/process', external: false },
  { label: 'Book a Fitting', to: '/book', external: false },
  { label: 'Instagram', to: BRAND.instagramUrl, external: true },
  { label: 'Contact', to: '/contact', external: false },
]

const CANVAS_W = 1560
const CANVAS_H = 743
const DOT_STEP = 14

export function Footer() {
  const canvasRef = useRef(null)
  const pointerRef = useRef({ x: -9999, y: -9999, active: false })
  const smoothRef = useRef({ x: CANVAS_W * 0.5, y: CANVAS_H * 0.5, intensity: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = CANVAS_W * dpr
    canvas.height = CANVAS_H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    // Precompute THOF letterform mask on offscreen canvas
    const offscreen = document.createElement('canvas')
    offscreen.width = CANVAS_W
    offscreen.height = CANVAS_H
    const octx = offscreen.getContext('2d')
    octx.fillStyle = '#000000'
    octx.fillRect(0, 0, CANVAS_W, CANVAS_H)
    octx.fillStyle = '#ffffff'
    octx.textAlign = 'center'
    octx.textBaseline = 'middle'
    octx.font = '700 470px Inter, -apple-system, BlinkMacSystemFont, sans-serif'
    octx.fillText('THOF', CANVAS_W / 2, CANVAS_H / 2 + 12)

    const imgData = octx.getImageData(0, 0, CANVAS_W, CANVAS_H).data
    const dots = []
    for (let y = DOT_STEP; y < CANVAS_H - DOT_STEP / 2; y += DOT_STEP) {
      for (let x = DOT_STEP; x < CANVAS_W - DOT_STEP / 2; x += DOT_STEP) {
        const idx = (Math.floor(y) * CANVAS_W + Math.floor(x)) * 4
        const isLetter = imgData[idx] > 128
        dots.push({ x, y, isLetter })
      }
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId = null

    const draw = () => {
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H)

      const { x: px, y: py, intensity } = smoothRef.current
      const radius = 240

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i]
        let alpha = dot.isLetter ? 0.055 : 0.015
        let dotRadius = dot.isLetter ? 2.1 : 1.3

        if (intensity > 0.005) {
          const dx = dot.x - px
          const dy = dot.y - py
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < radius) {
            const falloff = Math.pow(1 - dist / radius, 1.8) * intensity
            if (dot.isLetter) {
              alpha += falloff * 0.88
              dotRadius += falloff * 1.35
            } else {
              alpha += falloff * 0.1
            }
          }
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dotRadius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const tick = () => {
      const target = pointerRef.current
      const current = smoothRef.current

      if (target.active) {
        current.x += (target.x - current.x) * 0.18
        current.y += (target.y - current.y) * 0.18
        current.intensity += (1 - current.intensity) * 0.15
      } else {
        current.intensity += (0 - current.intensity) * 0.1
      }

      draw()

      const stillMoving =
        target.active
          ? Math.abs(target.x - current.x) > 0.5 ||
            Math.abs(target.y - current.y) > 0.5 ||
            current.intensity < 0.99
          : current.intensity > 0.005

      if (stillMoving) {
        rafId = requestAnimationFrame(tick)
      } else {
        rafId = null
      }
    }

    const kick = () => {
      if (reducedMotion) {
        smoothRef.current.x = pointerRef.current.x
        smoothRef.current.y = pointerRef.current.y
        smoothRef.current.intensity = pointerRef.current.active ? 1 : 0
        draw()
        return
      }
      if (!rafId) {
        rafId = requestAnimationFrame(tick)
      }
    }

    draw()

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      pointerRef.current = {
        x: ((e.clientX - rect.left) / rect.width) * CANVAS_W,
        y: ((e.clientY - rect.top) / rect.height) * CANVAS_H,
        active: true,
      }
      kick()
    }

    const handlePointerLeave = () => {
      pointerRef.current.active = false
      kick()
    }

    canvas.addEventListener('pointermove', handlePointerMove)
    canvas.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('pointerleave', handlePointerLeave)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <footer
      className="w-full"
      style={{
        backgroundColor: 'var(--color-void)',
        color: 'var(--color-sheet-white)',
      }}
    >
      {/* Top footer link row: exact 24px 20px padding */}
      <div
        className="w-full flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
        style={{ padding: '24px 20px' }}
      >
        <div className="flex flex-wrap items-center gap-6">
          <Link
            to="/"
            aria-label="THOF WOMAN — Home"
            className="inline-flex flex-col justify-center no-underline"
            style={{
              height: '40px',
              color: 'var(--color-sheet-white)',
              fontWeight: 700,
              fontSize: '18px',
              lineHeight: '19px',
              letterSpacing: '-0.36px',
              textTransform: 'lowercase',
            }}
          >
            <span>thof</span>
            <span>woman</span>
          </Link>
          <p
            className="m-0 type-fine-print"
            style={{ color: 'var(--thof-subtle)' }}
          >
            All rights reserved · Jos, Nigeria
          </p>
        </div>

        <nav
          aria-label="Site routes"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {FOOTER_LINKS.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.to}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline inline-flex items-center min-h-[48px] transition-opacity duration-200 hover:opacity-70"
                style={{
                  color: 'var(--color-sheet-white)',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '0.32px',
                }}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className="no-underline inline-flex items-center min-h-[48px] transition-opacity duration-200 hover:opacity-70"
                style={{
                  color: 'var(--color-sheet-white)',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '0.32px',
                }}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>
      </div>

      {/* 1560px × 743px dot-matrix THOF wordmark canvas */}
      <div className="w-full flex justify-center overflow-hidden">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="block w-full max-w-[1560px]"
          style={{
            aspectRatio: '1560 / 743',
            backgroundColor: 'var(--color-void)',
          }}
        />
      </div>
    </footer>
  )
}
