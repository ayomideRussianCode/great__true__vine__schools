import { useState } from 'react'
import Logo from './Logo.jsx'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Academics', href: '#academics' },
  { label: 'News', href: '#news' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Top info bar */}
      <div className="bg-wine-500 text-white text-xs px-6 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <span>📞 +234 800 000 0000 &nbsp;|&nbsp; ✉ info@greattruevine.edu.ng</span>
        <span>Mon – Fri: 7:00am – 5:00pm</span>
      </div>

      {/* Main nav */}
      <nav className="bg-blue-500 sticky top-0 z-50 shadow-lg">
        <div className="max-w-6xl mx-auto px-6 h-[68px] flex items-center justify-between gap-6">
          <a href="#home"><Logo light /></a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-white text-sm font-medium border-b-2 border-transparent hover:border-white/60 pb-1.5 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#admissions"
              className="bg-wine-500 hover:bg-wine-700 text-white text-sm font-semibold px-5 py-2.5 rounded transition-colors"
            >
              Enrol Now
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white p-1"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {open && (
        <div className="fixed inset-0 bg-blue-500 z-[100] flex flex-col items-center justify-center gap-8">
          <button
            className="absolute top-5 right-6 text-white text-3xl"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-white text-xl font-medium"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#admissions"
            className="bg-wine-500 text-white font-semibold px-6 py-3 rounded"
            onClick={() => setOpen(false)}
          >
            Enrol Now
          </a>
        </div>
      )}
    </>
  )
}
