import { Link } from 'react-router-dom'

export function FixedWordmarkBar() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center pointer-events-none"
      style={{
        height: '80px',
        padding: '0 20px',
        background: 'transparent',
        border: 'none',
        boxShadow: 'none',
        mixBlendMode: 'difference',
      }}
    >
      <Link
        to="/"
        aria-label="THOF WOMAN — Return to Atelier Letter"
        className="pointer-events-auto inline-flex flex-col justify-center no-underline select-none"
        style={{
          height: '40px',
          minWidth: '48px',
          color: '#ffffff',
          fontFamily: 'var(--font-sans)',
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
    </header>
  )
}
