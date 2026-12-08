import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CollectionStillLife } from '../components/AtelierVisuals'
import { COLLECTION_NOTES } from '../data/thofData'

export function CollectionPage() {
  const [expandedId, setExpandedId] = useState(null)

  useEffect(() => {
    document.title = 'Collection — THOF WOMAN | Bespoke Corporate Wear, Jos, Nigeria'
  }, [])

  return (
    <div className="w-full" style={{ backgroundColor: 'var(--color-studio-gray)' }}>
      {/* Full-bleed Studio Gray hero */}
      <section
        aria-label="Collection Hero"
        className="w-full bg-dotted-studio pt-[100px] pb-[64px]"
      >
        <CollectionStillLife />

        <div className="px-[20px] flex flex-col items-center text-center gap-4 mt-2">
          <p
            className="m-0 max-w-[520px]"
            style={{
              color: 'var(--color-graphite)',
              fontFamily: 'var(--font-sans)',
              fontWeight: 500,
              fontSize: '12px',
              lineHeight: '20px',
              letterSpacing: '0.12px',
            }}
          >
            Made to measure · Jos, Nigeria · Nationwide delivery in 10–14 working days
          </p>

          <Link to="/lookbook" className="light-action-btn min-h-[48px]">
            View Lookbook
          </Link>
        </div>
      </section>

      {/* Atelier notes journal */}
      <section
        aria-label="Atelier Notes — Collection Drops"
        className="w-full px-[20px] py-[80px]"
        style={{ backgroundColor: 'var(--color-studio-gray)' }}
      >
        <div className="max-w-[960px] mx-auto flex flex-col" style={{ gap: '40px' }}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h1 className="type-panel-title m-0" style={{ color: 'var(--color-void)' }}>
              Atelier Notes
            </h1>
            <span
              className="type-label uppercase"
              style={{ color: 'var(--color-graphite)' }}
            >
              [PLACEHOLDER: CURRENT COLLECTION NAMES / LINE SHEET]
            </span>
          </div>

          {COLLECTION_NOTES.map((note) => {
            const isExpanded = expandedId === note.id
            return (
              <article
                key={note.id}
                className="instrument-panel grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8"
                style={{ padding: '40px' }}
              >
                {/* Left rail */}
                <div className="flex flex-col items-start gap-4">
                  <div
                    aria-hidden="true"
                    className="w-[56px] h-[56px] flex items-center justify-center text-2xl"
                    style={{
                      borderRadius: '28px',
                      backgroundColor: 'var(--color-panel-wash)',
                      boxShadow: 'var(--shadow-note-icon)',
                    }}
                  >
                    <span>{note.iconEmoji}</span>
                  </div>

                  <div>
                    <h2
                      className="m-0"
                      style={{
                        color: 'var(--color-void)',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 700,
                        fontSize: '24px',
                        lineHeight: '1.2',
                      }}
                    >
                      {note.edition}
                    </h2>
                    <p
                      className="m-0 mt-2 type-fine-print"
                      style={{ color: 'var(--color-body-gray)' }}
                    >
                      {note.date}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : note.id)}
                    aria-expanded={isExpanded}
                    className="light-action-btn min-h-[48px] px-4"
                  >
                    {isExpanded ? 'Close Spec' : 'View'}
                  </button>
                </div>

                {/* Right rail */}
                <div className="flex flex-col items-start gap-5">
                  <p
                    className="m-0 type-note-lead"
                    style={{ color: 'var(--color-void)' }}
                  >
                    {note.lead}
                  </p>

                  <ul className="m-0 p-0 list-none flex flex-col gap-3">
                    {note.items.map((item, idx) => (
                      <li
                        key={idx}
                        className="relative type-note-item"
                        style={{
                          paddingLeft: '27px',
                          color: 'var(--thof-gray2)',
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-[10px] top-[11px] w-[3px] h-[3px] rounded-full"
                          style={{ backgroundColor: 'var(--thof-gray2)' }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {isExpanded && (
                    <div
                      className="w-full p-4"
                      style={{
                        backgroundColor: 'var(--color-panel-wash)',
                        borderRadius: '8px',
                      }}
                    >
                      <p
                        className="m-0 type-label uppercase"
                        style={{ color: 'var(--color-void)' }}
                      >
                        TAILORING SPECIFICATION
                      </p>
                      <p
                        className="m-0 mt-2 type-body"
                        style={{ color: 'var(--thof-gray2)' }}
                      >
                        Pattern drafted from 22 individual measurements in Jos, Nigeria.
                        Tailored in 10–14 working days with nationwide courier delivery.
                      </p>
                    </div>
                  )}

                  {/* Notice block with 3px Accent Olive rule */}
                  <div
                    className="w-full pl-4 py-1"
                    style={{
                      borderLeft: '3px solid var(--color-accent-olive)',
                    }}
                  >
                    <p
                      className="m-0 type-fine-print"
                      style={{ color: 'var(--thof-gray2)' }}
                    >
                      {note.notice}
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link to={note.ctaTo} className="light-action-btn min-h-[48px]">
                      {note.ctaLabel}
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
