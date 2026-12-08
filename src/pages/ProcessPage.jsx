import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BoltedCornerScrews } from '../components/AtelierVisuals'
import { PROCESS_PANELS } from '../data/thofData'

const MEASUREMENT_CHECKLIST = [
  'THOF WOMAN — 22-Point Measurement & Fitting Spec',
  '1. Neck base · 2. Across shoulder · 3. Shoulder slope',
  '4. Upper bust / Bust / Under-bust · 5. Natural waist · 6. High & full hip',
  '7. Front waist length · 8. Back waist length · 9. Sleeve pitch & bicep',
  '10. Trouser rise, thigh, knee & finished outseam',
  'Delivery: 10–14 working days from confirmation (Jos & Nationwide)',
].join('\n')

export function ProcessPage() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.title = 'Bespoke Process — THOF WOMAN | 10–14 Working Days'
  }, [])

  const handleCopySpec = async () => {
    try {
      await navigator.clipboard.writeText(MEASUREMENT_CHECKLIST)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    }
  }

  return (
    <div className="w-full pt-[120px] pb-[80px] px-[20px] bg-dotted-studio">
      <div className="max-w-[960px] mx-auto flex flex-col" style={{ gap: '40px' }}>
        {/* Lead Sunken Readout Panel with 10-14 Display Ghost digits */}
        <section
          aria-label="Tailoring Turnaround Specification"
          className="instrument-panel relative"
          style={{ padding: '40px' }}
        >
          <BoltedCornerScrews />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="type-panel-title m-0" style={{ color: 'var(--color-void)' }}>
              Bespoke Process
            </h1>
            <button
              type="button"
              onClick={handleCopySpec}
              className="type-label uppercase cursor-pointer inline-flex items-center px-4 min-h-[48px]"
              style={{
                borderRadius: '8px',
                backgroundColor: 'var(--color-panel-wash)',
                border: '1px solid rgba(0, 0, 0, 0.1)',
                color: 'var(--color-void)',
              }}
            >
              {copied ? 'COPIED SPEC ✓' : 'COPY FITTING SPEC'}
            </button>
          </div>

          <p className="m-0 mt-4 type-body max-w-[600px]" style={{ color: 'var(--thof-gray2)' }}>
            Four measured stages from your first consultation to nationwide dispatch. Every line is
            tracked like an instrument sheet inside our Jos atelier.
          </p>

          {/* Sunken Readout well on finely dotted field */}
          <div
            className="mt-8 p-6 md:p-10 bg-dotted-sunken flex flex-col items-center justify-center text-center"
            style={{ borderRadius: '8px' }}
          >
            <div
              className="type-display-digits select-none"
              style={{ color: 'var(--color-display-ghost)' }}
            >
              10–14
            </div>
            <div
              className="type-display-serial uppercase mt-1 select-none"
              style={{ color: 'var(--color-graphite)' }}
            >
              WORKING DAYS
            </div>
          </div>
        </section>

        {/* Four Bolted Instrument Panels */}
        <section
          aria-label="Four Stage Fitting Spec Panels"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {PROCESS_PANELS.map((panel) => (
            <article
              key={panel.badge}
              className="instrument-panel relative flex flex-col justify-between gap-6"
              style={{ padding: '40px' }}
            >
              <BoltedCornerScrews />

              <div className="flex flex-col items-start gap-4">
                <div className="w-full flex items-center justify-between gap-3">
                  <span
                    className="inline-flex items-center px-3 uppercase"
                    style={{
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: 'var(--color-panel-wash)',
                      border: '1px solid rgba(0, 0, 0, 0.1)',
                      color: 'var(--color-etch-line)',
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 700,
                      fontSize: '12px',
                      lineHeight: '18px',
                      letterSpacing: '0.12px',
                    }}
                  >
                    {panel.badge}
                  </span>
                  <span
                    className="type-label uppercase"
                    style={{ color: 'var(--color-graphite)' }}
                  >
                    {panel.code}
                  </span>
                </div>

                <h2
                  className="type-subheading m-0 pt-2"
                  style={{ color: 'var(--color-void)' }}
                >
                  {panel.title}
                </h2>

                <p className="m-0 type-body" style={{ color: 'var(--thof-gray2)' }}>
                  {panel.description}
                </p>
              </div>

              <div
                className="pt-4 border-t flex items-center justify-between gap-2"
                style={{ borderColor: 'var(--color-etch-line)' }}
              >
                <span
                  className="type-label uppercase"
                  style={{ color: 'var(--color-graphite)' }}
                >
                  {panel.specTag}
                </span>
              </div>
            </article>
          ))}
        </section>

        {/* Closing invitation */}
        <div className="flex justify-center pt-2">
          <Link to="/book" className="light-action-btn min-h-[48px]">
            Begin Your Piece
          </Link>
        </div>
      </div>
    </div>
  )
}
