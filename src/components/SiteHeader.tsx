import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { repositoryUrl } from '../links'

const navItems = [
  { href: '#overview', label: 'Overview' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#technology', label: 'Technology' },
  { href: '#impact', label: 'Impact' },
] as const

export function SiteHeader({ onOpenStudio }: { onOpenStudio: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="studio-container header-inner">
        <a className="brand-wordmark" href="#overview" onClick={() => setMenuOpen(false)}>
          <img src="/mark.svg" width="26" height="26" alt="" />
          <span>PatternCompile<span className="brand-ai">-AI</span></span>
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-repo" href={repositoryUrl} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            className="header-studio-cta"
            href="#prototype"
            onClick={(e) => {
              e.preventDefault()
              onOpenStudio()
            }}
          >
            <span>Enter Pattern Studio</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="mobile-nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="mobile-nav-drawer" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href={repositoryUrl} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
            GitHub repository <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            className="mobile-drawer-cta"
            href="#prototype"
            onClick={(e) => {
              e.preventDefault()
              setMenuOpen(false)
              onOpenStudio()
            }}
          >
            Enter Pattern Studio <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  )
}
