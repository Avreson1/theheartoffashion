import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { BRAND, MANIFESTO_PARAGRAPHS } from '../data/thofData'

export function HomePage() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const videoRef = useRef(null)
  const itemRefs = useRef([])

  useEffect(() => {
    document.title = 'THOF WOMAN — Bespoke Corporate Wear for Women | Jos, Nigeria'
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => {
      setPrefersReducedMotion(mq.matches)
      if (mq.matches) {
        setIsPlaying(false)
      }
    }
    syncMotion()
    mq.addEventListener('change', syncMotion)
    return () => mq.removeEventListener('change', syncMotion)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (isPlaying && !prefersReducedMotion) {
      video.play().catch(() => {
        // Fallback stand-in image remains visible if autoplay is blocked or no stream attached
      })
    } else {
      video.pause()
    }
  }, [isPlaying, prefersReducedMotion])

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean)
    if (!nodes.length) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((node) => node.setAttribute('data-reveal', 'visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -48px 0px' }
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      aria-label="The Atelier Letter"
      className="relative w-full overflow-hidden"
      style={{
        minHeight: '2844px',
        backgroundColor: 'var(--color-void)',
      }}
    >
      {/* Full-bleed edge-to-edge atelier table film surface */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <img
          src={BRAND.filmPlaceholderSrc}
          alt="Overhead view of the THOF WOMAN atelier table in Jos, Nigeria — stand-in brand board until overhead tailoring film is delivered"
          loading="lazy"
          decoding="async"
          data-playing={isPlaying && !prefersReducedMotion ? 'true' : 'false'}
          className="atelier-film-motion w-full h-full object-cover object-center"
        />
        {/* Film element ready for client-supplied overhead MP4/WebM loop */}
        <video
          ref={videoRef}
          poster={BRAND.filmPlaceholderSrc}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-0"
        />
        {/* Cool-light legibility tint + 75% bottom Void gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.42) 25%, rgba(0,0,0,0.62) 52%, rgba(0,0,0,0.9) 78%, #000000 100%)',
          }}
        />
        {/* Grain layer */}
        <div aria-hidden="true" className="film-grain-overlay absolute inset-0" />
      </div>

      {/* Editorial manifesto column: 400px centred on desktop, right half on mobile */}
      <div
        className="relative z-10 flex flex-col justify-between"
        style={{
          minHeight: '2844px',
          paddingTop: '20vh',
          paddingBottom: '120px',
        }}
      >
        <div
          className="ml-auto w-[66%] max-w-[400px] pr-[20px] md:mx-auto md:w-[400px] md:pr-0"
        >
          <h1
            className="type-heading m-0"
            style={{ color: 'var(--color-sheet-white)' }}
          >
            Celebrating Life&apos;s Defining Moments
          </h1>

          <div
            className="mt-16 flex flex-col"
            style={{ gap: '48px' }}
          >
            {MANIFESTO_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                ref={(el) => {
                  itemRefs.current[index] = el
                }}
                data-reveal="hidden"
                className="manifesto-reveal type-manifesto m-0"
                style={{ color: 'var(--color-sheet-white)' }}
              >
                {paragraph}
              </p>
            ))}

            {/* Single Signal Yellow sign-off line */}
            <p
              ref={(el) => {
                itemRefs.current[MANIFESTO_PARAGRAPHS.length] = el
              }}
              data-reveal="hidden"
              className="manifesto-reveal type-manifesto m-0"
              style={{ color: 'var(--color-thof-yellow)' }}
            >
              See you at your moment.
            </p>
          </div>

          {/* Quiet editorial invitation */}
          <div
            ref={(el) => {
              itemRefs.current[MANIFESTO_PARAGRAPHS.length + 1] = el
            }}
            data-reveal="hidden"
            className="manifesto-reveal mt-16 flex flex-wrap items-center gap-6"
          >
            <Link
              to="/book"
              className="no-underline inline-flex items-center min-h-[48px] type-body border-b border-white/40 pb-1 transition-opacity duration-200 hover:opacity-75"
              style={{ color: 'var(--color-sheet-white)' }}
            >
              Begin Your Piece →
            </Link>
            <Link
              to="/collection"
              className="no-underline inline-flex items-center min-h-[48px] type-body transition-opacity duration-200 hover:opacity-75"
              style={{ color: 'var(--color-muted-gray)' }}
            >
              View the Collection
            </Link>
          </div>

          {/* Instagram @thof_woman embed near the foot of the column */}
          <aside
            aria-label="Instagram @thof_woman"
            ref={(el) => {
              itemRefs.current[MANIFESTO_PARAGRAPHS.length + 2] = el
            }}
            data-reveal="hidden"
            className="manifesto-reveal mt-24 p-5"
            style={{
              border: '1px solid rgba(255, 255, 255, 0.22)',
              borderRadius: '4px',
              backgroundColor: 'rgba(0, 0, 0, 0.72)',
            }}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p
                  className="m-0 type-label uppercase"
                  style={{ color: 'var(--color-sheet-white)' }}
                >
                  INSTAGRAM · {BRAND.instagramHandle}
                </p>
                <p
                  className="m-0 mt-1 type-fine-print"
                  style={{ color: 'var(--color-muted-gray)' }}
                >
                  Jos, Nigeria · Atelier Dispatches
                </p>
              </div>
              <span
                className="type-label uppercase px-2 py-1"
                style={{
                  color: 'var(--color-sheet-white)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '4px',
                }}
              >
                LIVE FEED
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {['Cutting Table', 'Brass Lapel', 'Induction Suit'].map((caption, idx) => (
                <a
                  key={caption}
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${caption} on Instagram ${BRAND.instagramHandle}`}
                  className="block relative overflow-hidden aspect-square no-underline group"
                  style={{ border: '1px solid rgba(255,255,255,0.14)' }}
                >
                  <img
                    src={BRAND.filmPlaceholderSrc}
                    alt={`THOF WOMAN Instagram preview — ${caption}`}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale transition-transform duration-300 group-hover:scale-105"
                    style={{
                      objectPosition:
                        idx === 0 ? '20% 30%' : idx === 1 ? '55% 50%' : '80% 70%',
                    }}
                  />
                </a>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <p
                className="m-0 type-fine-print"
                style={{ color: 'var(--color-muted-gray)' }}
              >
                Tailored in 10–14 working days.
              </p>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline inline-flex items-center min-h-[48px] type-label uppercase transition-opacity duration-200 hover:opacity-75"
                style={{ color: 'var(--color-sheet-white)' }}
              >
                Follow {BRAND.instagramHandle} ↗
              </a>
            </div>
          </aside>
        </div>

        {/* Accessible motion pause/play control for WCAG 2.2.2 */}
        <div className="px-[20px] flex justify-start">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="min-h-[48px] px-3 bg-transparent border border-white/25 type-label uppercase cursor-pointer transition-colors hover:border-white/60"
            style={{
              color: 'var(--color-sheet-white)',
              borderRadius: '4px',
            }}
          >
            {isPlaying && !prefersReducedMotion ? 'Pause Atelier Film' : 'Play Atelier Film'}
          </button>
        </div>
      </div>
    </section>
  )
}
