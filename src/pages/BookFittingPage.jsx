import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BRAND } from '../data/thofData'

const GARMENT_TYPES = [
  'Bespoke Two-Piece Suit',
  'Three-Piece Corporate Set',
  'Inauguration / Milestone Coat Set',
  'Corporate Bulk / Executive Gifting',
]

const OCCASION_OPTIONS = [
  'Professional Induction',
  'Promotion / Executive Role',
  'Board Appointment',
  'Graduation / Convocation',
  'Inauguration / National Honour',
  'Corporate Bulk / Gifting',
  'Everyday Power Tailoring',
]

function SprocketPaperBar() {
  const dots = Array.from({ length: 36 })
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden py-4 flex items-center"
    >
      <div
        className="absolute left-0 right-0 top-1/2 -translate-y-1/2"
        style={{
          borderTop: '1px dashed #1f1f1f',
        }}
      />
      <div className="relative z-10 w-full flex items-center justify-between gap-4 px-[20px]">
        {dots.map((_, idx) => (
          <span
            key={idx}
            className="shrink-0 block"
            style={{
              width: '8px',
              height: '8px',
              backgroundColor: 'var(--color-seam-dot)',
            }}
          />
        ))}
      </div>
    </div>
  )
}

export function BookFittingPage() {
  const [searchParams] = useSearchParams()
  const formRef = useRef(null)
  const nameInputRef = useRef(null)

  const preselectedPiece = searchParams.get('piece') || ''

  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    city: '',
    occasion: OCCASION_OPTIONS[0],
    milestoneDate: '',
    garmentType: GARMENT_TYPES[0],
    notes: preselectedPiece ? `Interested in: ${preselectedPiece}` : '',
  })
  const [errorMsg, setErrorMsg] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    document.title = 'Book a Fitting — THOF WOMAN | Begin Your Piece'
  }, [])

  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true })
    }, 350)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errorMsg) setErrorMsg('')
  }

  const buildWhatsappHref = () => {
    const summary = [
      'Hello THOF WOMAN Atelier,',
      `Name: ${formData.name || '[Not specified]'}`,
      `WhatsApp: ${formData.whatsapp || '[Not specified]'}`,
      `City: ${formData.city || '[Not specified]'}`,
      `Occasion: ${formData.occasion}`,
      `Milestone Date: ${formData.milestoneDate || 'Flexible'}`,
      `Piece: ${formData.garmentType}`,
      formData.notes ? `Notes: ${formData.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n')

    return `https://wa.me/${BRAND.whatsappNumberRaw}?text=${encodeURIComponent(summary)}`
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.whatsapp.trim() || !formData.city.trim()) {
      setErrorMsg('Please enter your name, phone/WhatsApp number, and city to book a fitting.')
      return
    }
    setErrorMsg('')
    setSubmitted(true)
  }

  const fieldStyle = {
    backgroundColor: 'var(--color-void)',
    border: '1px solid var(--color-sheet-white)',
    borderRadius: '0px',
    color: 'var(--color-sheet-white)',
    minHeight: '48px',
    padding: '12px 14px',
  }

  return (
    <div
      className="w-full pt-[96px] pb-[80px]"
      style={{ backgroundColor: 'var(--color-void)' }}
    >
      {/* Tractor-feed Sprocket Paper Bar — the route's only ornament */}
      <SprocketPaperBar />

      <div
        className="max-w-[1120px] mx-auto px-[20px] flex flex-col"
        style={{ gap: '40px', marginTop: '40px' }}
      >
        {/* Title + Primary 0px Reveal Button */}
        <section
          aria-label="Begin your piece"
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
        >
          <h1
            className="type-display m-0 max-w-[640px]"
            style={{ color: 'var(--color-title-mist)' }}
          >
            Begin your piece
          </h1>

          <button
            type="button"
            onClick={scrollToForm}
            className="void-reveal-btn shrink-0"
          >
            <span className="void-reveal-btn__inner">Book a Fitting</span>
          </button>
        </section>

        {/* Two-column detail blocks with 64px column gap & 40px block gap */}
        <section
          aria-label="How bespoke fittings work"
          className="grid grid-cols-1 md:grid-cols-2"
          style={{ columnGap: '64px', rowGap: '40px', paddingTop: '24px' }}
        >
          <div className="flex flex-col gap-3">
            <h2 className="type-subheading m-0" style={{ color: 'var(--color-title-mist)' }}>
              Private Consultation
            </h2>
            <p
              className="m-0 font-bold text-[16px] leading-[24px]"
              style={{ color: 'var(--color-title-mist)' }}
            >
              01 · Occasion &amp; Cloth
            </p>
            <p className="type-body m-0" style={{ color: 'var(--color-muted-gray)' }}>
              Tell us the room you are stepping into — an induction, a board appointment, a
              promotion, or an inauguration. We advise on silhouette, lapel proportion, and
              climate-ready suiting before a single chalk line is drawn.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="type-subheading m-0" style={{ color: 'var(--color-title-mist)' }}>
              Atelier or Courier
            </h2>
            <p
              className="m-0 font-bold text-[16px] leading-[24px]"
              style={{ color: 'var(--color-title-mist)' }}
            >
              02 · 22-Point Measurements
            </p>
            <p className="type-body m-0" style={{ color: 'var(--color-muted-gray)' }}>
              Visit our atelier in Jos in person, or request our guided courier measurement kit
              anywhere in Lagos, Abuja, Port Harcourt, or nationwide, verified live by our cutter.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="type-subheading m-0" style={{ color: 'var(--color-title-mist)' }}>
              10–14 Working Days
            </h2>
            <p
              className="m-0 font-bold text-[16px] leading-[24px]"
              style={{ color: 'var(--color-title-mist)' }}
            >
              03 · Production Promise
            </p>
            <p className="type-body m-0" style={{ color: 'var(--color-muted-gray)' }}>
              Once cloth and measurements are confirmed, your pattern is drafted individually and
              tailored in 10–14 working days, followed by insured nationwide delivery.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="type-subheading m-0" style={{ color: 'var(--color-title-mist)' }}>
              Direct Concierge
            </h2>
            <p
              className="m-0 font-bold text-[16px] leading-[24px]"
              style={{ color: 'var(--color-title-mist)' }}
            >
              04 · WhatsApp &amp; Corporate Teams
            </p>
            <p className="type-body m-0" style={{ color: 'var(--color-muted-gray)' }}>
              Need immediate guidance for an upcoming date or corporate executive cohort? Reach the
              atelier desk directly on{' '}
              <a
                href={`https://wa.me/${BRAND.whatsappNumberRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline inline-flex items-center min-h-[48px]"
                style={{ color: 'var(--color-muted-gray)' }}
              >
                WhatsApp ({BRAND.whatsappNumberDisplay})
              </a>
              .
            </p>
          </div>
        </section>

        {/* Booking Form */}
        <section
          id="booking-form"
          ref={formRef}
          aria-label="Fitting Request Form"
          className="pt-8 border-t"
          style={{ borderColor: '#1f1f1f' }}
        >
          <div className="max-w-[720px] flex flex-col gap-6">
            <div>
              <h2 className="type-subheading m-0" style={{ color: 'var(--color-title-mist)' }}>
                Fitting Request
              </h2>
              <p className="type-body m-0 mt-2" style={{ color: 'var(--color-muted-gray)' }}>
                Complete the sheet below. Our Jos concierge confirms your slot within one working
                day.
              </p>
            </div>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="p-6 flex flex-col gap-4"
                style={{
                  border: '1px solid var(--color-sheet-white)',
                  backgroundColor: 'var(--color-void)',
                }}
              >
                <p className="type-subheading m-0" style={{ color: 'var(--color-title-mist)' }}>
                  Fitting request received.
                </p>
                <p className="type-body m-0" style={{ color: 'var(--color-muted-gray)' }}>
                  Thank you, {formData.name}. We have logged your {formData.garmentType} enquiry for{' '}
                  {formData.occasion} ({formData.city}). Your atelier consultation note is ready
                  below if you wish to open it directly in WhatsApp.
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <a
                    href={buildWhatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline inline-flex items-center min-h-[48px] type-body underline"
                    style={{ color: 'var(--color-sheet-white)' }}
                  >
                    Send summary via WhatsApp ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="bg-transparent border-0 p-0 cursor-pointer min-h-[48px] type-fine-print underline"
                    style={{ color: 'var(--color-muted-gray)' }}
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2">
                    <span
                      className="type-label uppercase"
                      style={{ color: 'var(--color-title-mist)' }}
                    >
                      Full Name *
                    </span>
                    <input
                      ref={nameInputRef}
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Adaeze Okafor"
                      value={formData.name}
                      onChange={handleChange}
                      className="type-body w-full"
                      style={fieldStyle}
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span
                      className="type-label uppercase"
                      style={{ color: 'var(--color-title-mist)' }}
                    >
                      Phone / WhatsApp *
                    </span>
                    <input
                      type="tel"
                      name="whatsapp"
                      required
                      autoComplete="tel"
                      placeholder="+234 800 000 0000"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      className="type-body w-full"
                      style={fieldStyle}
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span
                      className="type-label uppercase"
                      style={{ color: 'var(--color-title-mist)' }}
                    >
                      City *
                    </span>
                    <input
                      type="text"
                      name="city"
                      required
                      autoComplete="address-level2"
                      placeholder="Jos / Abuja / Lagos"
                      value={formData.city}
                      onChange={handleChange}
                      className="type-body w-full"
                      style={fieldStyle}
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span
                      className="type-label uppercase"
                      style={{ color: 'var(--color-title-mist)' }}
                    >
                      Milestone Date
                    </span>
                    <input
                      type="date"
                      name="milestoneDate"
                      value={formData.milestoneDate}
                      onChange={handleChange}
                      className="type-body w-full"
                      style={{
                        ...fieldStyle,
                        colorScheme: 'dark',
                      }}
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span
                      className="type-label uppercase"
                      style={{ color: 'var(--color-title-mist)' }}
                    >
                      Occasion
                    </span>
                    <select
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleChange}
                      className="type-body w-full"
                      style={fieldStyle}
                    >
                      {OCCASION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} style={{ backgroundColor: '#000', color: '#fff' }}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-2">
                    <span
                      className="type-label uppercase"
                      style={{ color: 'var(--color-title-mist)' }}
                    >
                      Garment Type
                    </span>
                    <select
                      name="garmentType"
                      value={formData.garmentType}
                      onChange={handleChange}
                      className="type-body w-full"
                      style={fieldStyle}
                    >
                      {GARMENT_TYPES.map((opt) => (
                        <option key={opt} value={opt} style={{ backgroundColor: '#000', color: '#fff' }}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span
                    className="type-label uppercase"
                    style={{ color: 'var(--color-title-mist)' }}
                  >
                    Atelier Notes (Optional)
                  </span>
                  <textarea
                    name="notes"
                    rows={3}
                    placeholder="Preferred colours, measurement preference (Jos visit or courier kit), or corporate team size."
                    value={formData.notes}
                    onChange={handleChange}
                    className="type-body w-full"
                    style={fieldStyle}
                  />
                </label>

                {errorMsg && (
                  <p
                    role="alert"
                    className="m-0 type-body"
                    style={{ color: 'var(--color-sheet-white)' }}
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  {/* The ONE saturated element on the page */}
                  <div className="lit-fitting-well">
                    <button type="submit" className="signal-yellow-btn">
                      BOOK A FITTING
                    </button>
                  </div>

                  <a
                    href={buildWhatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[48px] type-body underline"
                    style={{ color: 'var(--color-muted-gray)' }}
                  >
                    Or chat on WhatsApp ({BRAND.whatsappNumberDisplay}) ↗
                  </a>
                </div>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
