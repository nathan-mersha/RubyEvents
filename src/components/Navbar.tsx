import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/experience', label: 'Experience' },
  { to: '/team', label: 'Team' },
  { to: '/contact', label: 'Contact' },
]

const navLinks = links.filter((l) => l.to !== '/contact')

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex justify-between items-center h-18 py-3">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img src="/branding.png" alt="Ruby's Logo" className="h-9 w-auto" />
            <span className="hidden sm:block text-[10px] font-bold uppercase tracking-[0.25em] text-gray border-l border-gray-200 pl-3">
              Event Organizer
            </span>
          </Link>

          {/* Desktop nav — center */}
          <div className="hidden md:flex items-center gap-0">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`relative px-4 py-1.5 text-sm font-medium transition-colors group ${
                  pathname === l.to ? 'text-ruby' : 'text-dark/70 hover:text-ruby'
                }`}
              >
                {l.label}
                <span
                  className={`absolute bottom-0 left-4 right-4 h-px bg-ruby transition-transform origin-left ${
                    pathname === l.to ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/contact"
              className="bg-ruby text-white text-xs font-semibold uppercase tracking-widest px-5 py-2.5 hover:bg-ruby-dark transition-colors"
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-dark hover:text-ruby transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-6 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`px-3 py-2.5 text-sm font-medium border-l-2 transition-colors ${
                  pathname === l.to
                    ? 'border-ruby text-ruby bg-ruby/5'
                    : 'border-transparent text-dark/70 hover:border-ruby/40 hover:text-ruby'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
