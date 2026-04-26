import { useState, useEffect, useRef } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'


const apps = [
  {
    href: 'https://logyxx.github.io/docflow',
    name: 'DocFlow',
    desc: 'Document Intelligence Pipeline',
    tag: 'Live',
    icon: '⬡',
    external: true,
  },
  {
    href: '/newsiq',
    name: 'NewsIQ',
    desc: 'Real-Time Market Intelligence',
    tag: 'Soon',
    icon: '◈',
    external: false,
  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [appsOpen, setAppsOpen] = useState(false)
  const appsRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setAppsOpen(false)
  }, [location])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (appsRef.current && !appsRef.current.contains(e.target as Node)) {
        setAppsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const isAppActive = apps.some(a => !a.external && location.pathname === a.href)

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-bg-primary/95 backdrop-blur-md border-b border-forest-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-3 group">
          <LogoMark />
          <span className="text-ink-primary font-semibold tracking-widest text-sm uppercase">
            Logyxx
          </span>
        </NavLink>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'text-ink-primary bg-forest-muted/40'
                  : 'text-ink-secondary hover:text-ink-primary hover:bg-bg-hover'
              }`
            }
          >
            Home
          </NavLink>

          {/* Applications dropdown */}
          <div ref={appsRef} className="relative">
            <button
              onClick={() => setAppsOpen(o => !o)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                isAppActive || appsOpen
                  ? 'text-ink-primary bg-forest-muted/40'
                  : 'text-ink-secondary hover:text-ink-primary hover:bg-bg-hover'
              }`}
            >
              Applications
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${appsOpen ? 'rotate-180' : ''}`}
                viewBox="0 0 12 12" fill="none"
              >
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {appsOpen && (
              <div className="absolute top-full right-0 mt-2 w-64 rounded-xl border border-forest-border bg-bg-card shadow-2xl overflow-hidden animate-fade-up">
                {apps.map(app => (
                  <button
                    key={app.href}
                    onClick={() => {
                      if (app.external) window.open(app.href, '_blank', 'noopener,noreferrer')
                      else navigate(app.href)
                      setAppsOpen(false)
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-bg-hover transition-colors text-left group"
                  >
                    <span className="text-xl text-forest-accent opacity-70">{app.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-ink-primary">{app.name}</span>
                        <span className={`text-xs px-1.5 py-0.5 rounded font-mono ${
                          app.tag === 'Live'
                            ? 'bg-forest-accent/20 text-forest-accent'
                            : 'bg-bg-secondary text-ink-muted'
                        }`}>
                          {app.tag}
                        </span>
                      </div>
                      <p className="text-xs text-ink-muted mt-0.5">{app.desc}</p>
                    </div>
                    <svg className="w-3.5 h-3.5 text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                ))}
                <div className="border-t border-forest-border px-4 py-2.5 bg-bg-secondary">
                  <p className="text-xs text-ink-muted font-mono">More coming soon</p>
                </div>
              </div>
            )}
          </div>

          <a
            href="https://github.com/Logyxx"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-4 py-2 rounded-md text-sm font-medium border border-forest-border text-ink-secondary hover:text-ink-primary hover:border-forest-accent transition-all duration-200 flex items-center gap-2"
          >
            <GithubIcon />
            GitHub
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-ink-secondary hover:text-ink-primary"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span className={`block h-px bg-current transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-px bg-current transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-px bg-current transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-bg-secondary border-b border-forest-border px-4 py-3 flex flex-col gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-4 py-3 rounded-md text-sm font-medium transition-all ${
                isActive ? 'text-ink-primary bg-forest-muted/40' : 'text-ink-secondary hover:text-ink-primary'
              }`
            }
          >
            Home
          </NavLink>
          <div className="px-4 pt-2 pb-1">
            <p className="text-xs text-ink-muted font-mono uppercase tracking-wider">Applications</p>
          </div>
          {apps.map(app => app.external ? (
            <a
              key={app.href}
              href={app.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-md text-sm transition-all text-ink-secondary hover:text-ink-primary"
            >
              <span className="text-forest-accent">{app.icon}</span>
              <span>{app.name}</span>
              <span className="ml-auto text-xs px-1.5 py-0.5 rounded font-mono bg-forest-accent/20 text-forest-accent">{app.tag}</span>
            </a>
          ) : (
            <NavLink
              key={app.href}
              to={app.href}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-md text-sm transition-all ${
                  isActive ? 'text-ink-primary bg-forest-muted/40' : 'text-ink-secondary hover:text-ink-primary'
                }`
              }
            >
              <span className="text-forest-accent">{app.icon}</span>
              <span>{app.name}</span>
              <span className="ml-auto text-xs px-1.5 py-0.5 rounded font-mono text-ink-muted">{app.tag}</span>
            </NavLink>
          ))}
          <a
            href="https://github.com/Logyxx"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-3 text-sm text-ink-secondary hover:text-ink-primary"
          >
            <GithubIcon /> GitHub
          </a>
        </div>
      )}
    </nav>
  )
}

function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8 shrink-0">
      <rect width="32" height="32" rx="6" fill="#3a7a32" />
      <text x="16" y="22" textAnchor="middle" fill="white" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">LX</text>
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}
