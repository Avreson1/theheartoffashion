import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BRAND, LOOKBOOK_PLATES } from '../data/thofData'

export function LookbookPage() {
  useEffect(() => {
    document.title = 'Lookbook — THOF WOMAN | Celebrating Power Women'
  }, [])

  return (
    <div
      className="w-full pt-[120px] pb-[80px]"
      style={{ backgroundColor: 'var(--color-sheet-white)' }}
    >
      <div className="max-w-[960px] mx-auto px-[20px] pb-12">
        <p className="type-label uppercase m-0" style={{ color: 'var(--color-graphite)' }}>
          MILESTONE CLIENT GALLERY · [PLACEHOLDER: CLIENT PHOTOGRAPHY]
        </p>
        <h1 className="type-panel-title m-0 mt-3" style={{ color: 'var(--color-void)' }}>
          Made for Power Women
        </h1>
        <p className="type-body m-0 mt-4 max-w-[580px]" style={{ color: 'var(--thof-gray2)' }}>
          Different women, different stories, one shared spirit. Uncropped editorial plates from
          inductions, partnership announcements, and inaugural lectures across Nigeria.
        </p>
      </div>

      {/* Full-bleed grayscale rows — never cropped into rounded cards */}
      <div className="flex flex-col" style={{ gap: '80px' }}>
        {LOOKBOOK_PLATES.map((plate, index) => (
          <article key={plate.id} className="w-full">
            <div
              className="w-full overflow-hidden"
              style={{
                borderRadius: '0px',
                backgroundColor: 'var(--color-studio-gray)',
              }}
            >
              <img
                src={BRAND.filmPlaceholderSrc}
                alt={`${plate.plateTitle} — ${plate.client} (${plate.occasion})`}
                loading="lazy"
                className="w-full h-[360px] md:h-[520px] object-cover grayscale block"
                style={{
                  borderRadius: '0px',
                  objectPosition:
                    index === 0 ? '25% 35%' : index === 1 ? '50% 50%' : '75% 65%',
                }}
              />
            </div>

            <div className="max-w-[960px] mx-auto px-[20px] pt-6 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="type-label uppercase inline-flex items-center px-3"
                  style={{
                    height: '32px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--color-panel-wash)',
                    border: '1px solid rgba(0, 0, 0, 0.1)',
                    color: 'var(--color-void)',
                  }}
                >
                  {plate.client}
                </span>
                <span
                  className="type-label uppercase inline-flex items-center px-3"
                  style={{
                    height: '32px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--color-panel-wash)',
                    border: '1px solid rgba(0, 0, 0, 0.1)',
                    color: 'var(--color-graphite)',
                  }}
                >
                  {plate.occasion}
                </span>
              </div>

              <blockquote
                className="m-0 type-manifesto max-w-[720px]"
                style={{ color: 'var(--color-void)' }}
              >
                {plate.quote}
              </blockquote>

              <p className="m-0 type-fine-print" style={{ color: 'var(--thof-gray2)' }}>
                {plate.plateTitle} · {plate.plateNote}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="max-w-[960px] mx-auto px-[20px] pt-16 flex flex-wrap gap-4">
        <Link to="/book" className="light-action-btn min-h-[48px]">
          Book a Fitting
        </Link>
        <Link
          to="/collection"
          className="inline-flex items-center min-h-[48px] px-4 type-fine-print no-underline"
          style={{ color: 'var(--color-graphite)' }}
        >
          ← Return to Collection
        </Link>
      </div>
    </div>
  )
}
