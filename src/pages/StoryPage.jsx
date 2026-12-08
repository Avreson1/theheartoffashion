import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { DocumentaryPlate } from '../components/AtelierVisuals'

const STORY_BADGES = ['JOS, NIGERIA', 'EST. ATELIER', 'MADE TO MEASURE']
const VALUE_BADGES = ['QUALITY', 'TRUST', 'CELEBRATION', 'CRAFTSMANSHIP', 'CONFIDENCE']

export function StoryPage() {
  useEffect(() => {
    document.title = 'Story — THOF WOMAN | Jos, Nigeria Atelier'
  }, [])

  return (
    <div
      className="w-full pt-[120px] pb-[80px] px-[20px] bg-dotted-studio"
    >
      <div className="max-w-[960px] mx-auto flex flex-col" style={{ gap: '40px' }}>
        {/* Header Instrument Panel */}
        <section
          aria-label="The THOF WOMAN Story"
          className="instrument-panel"
          style={{ padding: '40px' }}
        >
          <div className="flex flex-wrap gap-2 mb-6">
            {STORY_BADGES.map((badge) => (
              <span
                key={badge}
                className="type-label uppercase inline-flex items-center px-3"
                style={{
                  height: '32px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--color-panel-wash)',
                  border: '1px solid rgba(0, 0, 0, 0.1)',
                  color: 'var(--color-void)',
                }}
              >
                {badge}
              </span>
            ))}
          </div>

          <h1 className="type-panel-title m-0" style={{ color: 'var(--color-void)' }}>
            THE THOF WOMAN
          </h1>

          <div
            className="mt-6 flex flex-col gap-4 max-w-[680px] type-body"
            style={{ color: 'var(--thof-gray2)' }}
          >
            <p className="m-0">
              THOF WOMAN began with a simple observation: Nigerian women were leading courts,
              clinics, faculties, and boardrooms, yet corporate tailoring still forced them into
              compromised shoulders and borrowed silhouettes.
            </p>
            <p className="m-0">
              From our atelier in Jos, Nigeria, we decided the garment should rise to the woman
              wearing it. Different women, different stories, one shared spirit. Made for Power
              Women at life&apos;s defining moments — professional inductions, promotions, board
              appointments, graduations, and inaugurations.
            </p>
            <p className="m-0">
              Every piece is cut to your exact measure and tailored in 10–14 working days, ready for
              nationwide delivery wherever your milestone awaits.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2" aria-label="Brand Pillars">
            {VALUE_BADGES.map((value) => (
              <span
                key={value}
                className="type-label uppercase inline-flex items-center px-3"
                style={{
                  height: '32px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--color-panel-wash)',
                  border: '1px solid rgba(0, 0, 0, 0.1)',
                  color: 'var(--color-graphite)',
                }}
              >
                {value}
              </span>
            ))}
          </div>
        </section>

        {/* Documentary Atelier Plates */}
        <section
          aria-label="Atelier Documentary Plates"
          className="instrument-panel flex flex-col gap-8"
          style={{ padding: '40px' }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="type-panel-title m-0" style={{ color: 'var(--color-void)' }}>
              Inside the Jos Atelier
            </h2>
            <span
              className="type-label uppercase"
              style={{ color: 'var(--color-body-gray)' }}
            >
              DOCUMENTARY SERIES · GRAYSCALE
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DocumentaryPlate
              variant="table"
              title="01 · THE CUTTING TABLE"
              caption="[PLACEHOLDER: Grayscale photograph of pattern drafting on the atelier table]"
            />
            <DocumentaryPlate
              variant="hands"
              title="02 · THE TAILOR'S HANDS"
              caption="[PLACEHOLDER: Grayscale photograph of hand-basting and lapel pressing]"
            />
            <DocumentaryPlate
              variant="machine"
              title="03 · THE LOCKSTITCH BENCH"
              caption="[PLACEHOLDER: Grayscale photograph of precision stitching in Jos]"
            />
            <DocumentaryPlate
              variant="portrait"
              title="04 · FOUNDER PORTRAIT [PLACEHOLDER]"
              caption="[PLACEHOLDER: Founder bio and documentary portrait]"
            />
          </div>

          <div
            className="pt-4 border-t flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            style={{ borderColor: 'var(--color-etch-line)' }}
          >
            <p className="m-0 type-body max-w-[540px]" style={{ color: 'var(--thof-gray2)' }}>
              [PLACEHOLDER: Founder bio — share the founder&apos;s story, training, and vision
              for THOF WOMAN in Jos, Nigeria.]
            </p>
            <Link to="/book" className="light-action-btn min-h-[48px] shrink-0">
              Book a Fitting
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
