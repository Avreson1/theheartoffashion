export function CollectionStillLife() {
  return (
    <figure className="m-0 w-full max-w-[920px] mx-auto px-5">
      <div
        className="w-full flex items-center justify-center py-10 md:py-16"
        aria-label="Still life of golden tailoring notions — thimble, shears, spool, and brass button — arranged around a dark folded garment on Studio Gray"
      >
        <svg
          viewBox="0 0 880 440"
          role="img"
          aria-label="Glossy golden tailoring notions arranged around a dark folded wool suit lapel on Studio Gray"
          className="w-full h-auto max-w-[760px]"
        >
          <defs>
            <linearGradient id="darkGarment" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1b1b1b" />
              <stop offset="55%" stopColor="#0a0a0a" />
              <stop offset="100%" stopColor="#000000" />
            </linearGradient>
            <linearGradient id="lapelShade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2b2b2b" />
              <stop offset="100%" stopColor="#111111" />
            </linearGradient>
            <linearGradient id="brassGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff099" />
              <stop offset="35%" stopColor="#ffdb01" />
              <stop offset="75%" stopColor="#cfa700" />
              <stop offset="100%" stopColor="#8f7100" />
            </linearGradient>
            <radialGradient id="buttonGloss" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fff6bd" />
              <stop offset="45%" stopColor="#e5c501" />
              <stop offset="100%" stopColor="#7a5e00" />
            </radialGradient>
          </defs>

          {/* Soft contact shadows on Studio Gray */}
          <ellipse cx="440" cy="245" rx="220" ry="135" fill="rgba(0,0,0,0.08)" />
          <ellipse cx="165" cy="185" rx="68" ry="26" fill="rgba(0,0,0,0.07)" />
          <ellipse cx="708" cy="275" rx="76" ry="30" fill="rgba(0,0,0,0.08)" />

          {/* Dark folded tailored garment */}
          <g>
            <rect
              x="230"
              y="88"
              width="420"
              height="270"
              rx="6"
              fill="url(#darkGarment)"
            />
            {/* Crisp fold edge */}
            <path
              d="M230 190 L650 190 L650 352 Q650 358 644 358 L236 358 Q230 358 230 352 Z"
              fill="#0d0d0d"
            />
            {/* Tailored peak lapel */}
            <polygon
              points="280,88 452,88 395,212 315,172"
              fill="url(#lapelShade)"
            />
            <polygon
              points="600,88 452,88 502,212 565,170"
              fill="#191919"
            />
            {/* Chalk tailor line */}
            <line
              x1="315"
              y1="172"
              x2="395"
              y2="212"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            {/* Woven atelier neck label */}
            <rect
              x="404"
              y="104"
              width="72"
              height="24"
              fill="#000000"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1"
            />
            <text
              x="440"
              y="120"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="8.5"
              fontWeight="700"
              letterSpacing="1.6"
              fontFamily="Inter, sans-serif"
            >
              THOF WOMAN
            </text>
          </g>

          {/* Golden tailoring shears (left) */}
          <g transform="translate(86, 128) rotate(-18)">
            <path
              d="M72 42 L210 12 L210 22 L76 52 Z"
              fill="url(#brassGold)"
            />
            <path
              d="M72 52 L212 72 L206 82 L70 60 Z"
              fill="url(#brassGold)"
            />
            <circle cx="88" cy="48" r="4.5" fill="#7a5e00" />
            <ellipse
              cx="40"
              cy="34"
              rx="24"
              ry="16"
              fill="none"
              stroke="url(#brassGold)"
              strokeWidth="8"
            />
            <ellipse
              cx="36"
              cy="72"
              rx="28"
              ry="18"
              fill="none"
              stroke="url(#brassGold)"
              strokeWidth="8"
            />
          </g>

          {/* Golden thimble (top right) */}
          <g transform="translate(692, 96) rotate(16)">
            <path
              d="M12 52 L18 10 Q32 -2 46 10 L52 52 Z"
              fill="url(#brassGold)"
            />
            <ellipse cx="32" cy="52" rx="20" ry="6" fill="#997900" />
            <circle cx="26" cy="22" r="2" fill="rgba(0,0,0,0.22)" />
            <circle cx="36" cy="20" r="2" fill="rgba(0,0,0,0.22)" />
            <circle cx="24" cy="32" r="2" fill="rgba(0,0,0,0.22)" />
            <circle cx="34" cy="31" r="2" fill="rgba(0,0,0,0.22)" />
            <circle cx="42" cy="34" r="2" fill="rgba(0,0,0,0.22)" />
          </g>

          {/* Golden thread spool (bottom right) */}
          <g transform="translate(694, 210) rotate(-10)">
            <ellipse cx="36" cy="12" rx="28" ry="9" fill="url(#brassGold)" />
            <rect x="12" y="12" width="48" height="62" fill="#cfa700" />
            <line x1="12" y1="24" x2="60" y2="24" stroke="#b38d00" strokeWidth="1.5" />
            <line x1="12" y1="36" x2="60" y2="36" stroke="#b38d00" strokeWidth="1.5" />
            <line x1="12" y1="48" x2="60" y2="48" stroke="#b38d00" strokeWidth="1.5" />
            <line x1="12" y1="60" x2="60" y2="60" stroke="#b38d00" strokeWidth="1.5" />
            <ellipse cx="36" cy="74" rx="28" ry="9" fill="url(#brassGold)" />
          </g>

          {/* Two brass jacket buttons */}
          <g transform="translate(382, 276)">
            <circle cx="0" cy="0" r="21" fill="url(#buttonGloss)" />
            <circle cx="0" cy="0" r="15" fill="none" stroke="#8f7100" strokeWidth="1.2" />
            <circle cx="-4.5" cy="-4.5" r="2" fill="#4f3d00" />
            <circle cx="4.5" cy="-4.5" r="2" fill="#4f3d00" />
            <circle cx="-4.5" cy="4.5" r="2" fill="#4f3d00" />
            <circle cx="4.5" cy="4.5" r="2" fill="#4f3d00" />
          </g>
          <g transform="translate(442, 304)">
            <circle cx="0" cy="0" r="16" fill="url(#buttonGloss)" />
            <circle cx="0" cy="0" r="11" fill="none" stroke="#8f7100" strokeWidth="1" />
            <circle cx="-3.5" cy="-3.5" r="1.6" fill="#4f3d00" />
            <circle cx="3.5" cy="-3.5" r="1.6" fill="#4f3d00" />
            <circle cx="-3.5" cy="3.5" r="1.6" fill="#4f3d00" />
            <circle cx="3.5" cy="3.5" r="1.6" fill="#4f3d00" />
          </g>
        </svg>
      </div>
      <figcaption
        className="text-center type-label uppercase pb-6"
        style={{ color: 'var(--color-graphite)' }}
      >
        [PLACEHOLDER: CLIENT STUDIO STILL LIFE OF GOLDEN NOTIONS AROUND FOLDED GARMENT]
      </figcaption>
    </figure>
  )
}

export function DocumentaryPlate({ title, caption, variant = 'table' }) {
  return (
    <figure className="m-0 w-full bg-dotted-panel p-5 border border-black/10">
      <div className="w-full overflow-hidden bg-black/5">
        <svg
          viewBox="0 0 640 360"
          role="img"
          aria-label={caption}
          className="w-full h-auto block"
        >
          <rect width="640" height="360" fill="#d9d9d9" />
          {variant === 'table' && (
            <g fill="none" stroke="#222222" strokeWidth="1.5">
              <rect x="60" y="48" width="520" height="264" fill="#c9c9c9" stroke="#444" />
              <path d="M120 90 L380 90 L350 265 L140 265 Z" fill="#181818" stroke="none" />
              <path d="M150 112 L345 112" stroke="#ffffff" strokeDasharray="6 6" />
              <path d="M420 115 L535 160 L515 245 L405 220 Z" fill="#ededed" stroke="#555" />
              <line x1="88" y1="292" x2="552" y2="292" stroke="#555" strokeDasharray="3 5" />
            </g>
          )}
          {variant === 'hands' && (
            <g>
              <rect x="0" y="0" width="640" height="360" fill="#cfcfcf" />
              <path d="M90 290 Q240 160 360 190 T560 120 L560 360 L90 360 Z" fill="#1b1b1b" />
              <path d="M235 138 Q305 168 355 150" fill="none" stroke="#f5f5f5" strokeWidth="2.5" strokeDasharray="5 5" />
              <circle cx="385" cy="185" r="14" fill="#444" />
            </g>
          )}
          {variant === 'machine' && (
            <g>
              <rect x="0" y="0" width="640" height="360" fill="#d4d4d4" />
              <rect x="130" y="220" width="380" height="54" fill="#222" />
              <path d="M190 220 L190 105 L430 105 L430 165 L370 165 L370 140 L250 140 L250 220 Z" fill="#111" />
              <line x1="402" y1="165" x2="402" y2="220" stroke="#777" strokeWidth="2" />
              <circle cx="215" cy="122" r="16" fill="#555" />
            </g>
          )}
          {variant === 'portrait' && (
            <g>
              <rect x="0" y="0" width="640" height="360" fill="#d6d6d6" />
              <circle cx="320" cy="128" r="46" fill="#2b2b2b" />
              <path d="M210 340 Q222 205 320 205 Q418 205 430 340 Z" fill="#141414" />
              <path d="M285 208 L320 278 L355 208" fill="none" stroke="#ffffff" strokeWidth="2" />
            </g>
          )}
        </svg>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span className="type-label uppercase" style={{ color: 'var(--color-void)' }}>
          {title}
        </span>
        <span className="type-fine-print" style={{ color: 'var(--color-body-gray)' }}>
          {caption}
        </span>
      </figcaption>
    </figure>
  )
}

export function BoltedCornerScrews() {
  const screwStyle = {
    width: '8px',
    height: '8px',
    borderRadius: '9999px',
    backgroundColor: 'var(--color-etch-line)',
    border: '1px solid rgba(0,0,0,0.18)',
  }
  return (
    <>
      <span aria-hidden="true" className="absolute top-3 left-3" style={screwStyle} />
      <span aria-hidden="true" className="absolute top-3 right-3" style={screwStyle} />
      <span aria-hidden="true" className="absolute bottom-3 left-3" style={screwStyle} />
      <span aria-hidden="true" className="absolute bottom-3 right-3" style={screwStyle} />
    </>
  )
}
