import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BRAND, FAQ_ITEMS } from '../data/thofData'

export function ContactPage() {
  useEffect(() => {
    document.title = 'FAQ & Contact — THOF WOMAN | Jos, Nigeria'
  }, [])

  return (
    <div className="w-full pt-[120px] pb-[80px] px-[20px] bg-dotted-studio">
      <div className="max-w-[960px] mx-auto flex flex-col" style={{ gap: '40px' }}>
        {/* Contact Header Panel */}
        <section
          aria-label="Contact THOF WOMAN Atelier"
          className="instrument-panel flex flex-col gap-6"
          style={{ padding: '40px' }}
        >
          <span
            className="type-label uppercase inline-flex items-center self-start px-3"
            style={{
              height: '32px',
              borderRadius: '8px',
              backgroundColor: 'var(--color-panel-wash)',
              border: '1px solid rgba(0, 0, 0, 0.1)',
              color: 'var(--color-void)',
            }}
          >
            ATELIER DESK · JOS, NIGERIA
          </span>

          <h1 className="type-panel-title m-0" style={{ color: 'var(--color-void)' }}>
            Questions &amp; Private Enquiries
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div>
              <p className="type-label uppercase m-0" style={{ color: 'var(--color-graphite)' }}>
                ATELIER LOCATION
              </p>
              <p className="type-body m-0 mt-1" style={{ color: 'var(--thof-gray2)' }}>
                {BRAND.location}
              </p>
            </div>
            <div>
              <p className="type-label uppercase m-0" style={{ color: 'var(--color-graphite)' }}>
                WHATSAPP CONCIERGE
              </p>
              <a
                href={`https://wa.me/${BRAND.whatsappNumberRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="type-body inline-flex items-center min-h-[48px] mt-1 no-underline hover:underline"
                style={{ color: 'var(--color-void)' }}
              >
                {BRAND.whatsappNumberDisplay}
              </a>
            </div>
            <div>
              <p className="type-label uppercase m-0" style={{ color: 'var(--color-graphite)' }}>
                INSTAGRAM
              </p>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="type-body inline-flex items-center min-h-[48px] mt-1 no-underline hover:underline"
                style={{ color: 'var(--color-void)' }}
              >
                {BRAND.instagramHandle} ↗
              </a>
            </div>
          </div>

          <div className="pt-2">
            <Link to="/book" className="light-action-btn min-h-[48px]">
              Begin Your Piece
            </Link>
          </div>
        </section>

        {/* FAQ Sheet White Panels */}
        {FAQ_ITEMS.map((item) => (
          <section
            key={item.question}
            className="instrument-panel flex flex-col gap-4"
            style={{ padding: '40px' }}
          >
            <h2 className="type-panel-title m-0" style={{ color: 'var(--color-void)' }}>
              {item.question}
            </h2>
            <p className="type-body m-0 max-w-[700px]" style={{ color: 'var(--thof-gray2)' }}>
              {item.answer}
            </p>

            {item.technicalSpecs && (
              <div
                className="mt-2 p-5 flex flex-col gap-2"
                style={{
                  backgroundColor: 'var(--color-panel-wash)',
                  borderRadius: '8px',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                }}
              >
                {item.technicalSpecs.map((spec) => (
                  <code
                    key={spec}
                    className="type-mono-spec block"
                    style={{ color: 'var(--color-void)' }}
                  >
                    {spec}
                  </code>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
