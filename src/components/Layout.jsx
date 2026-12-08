import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { FixedWordmarkBar } from './FixedWordmarkBar'
import { Footer } from './Footer'

export function Layout({ children }) {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-3 focus:bg-white focus:text-black type-label"
      >
        Skip to content
      </a>
      <FixedWordmarkBar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
