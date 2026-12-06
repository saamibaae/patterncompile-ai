import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { repositoryUrl } from '../links'

const navItems = [
  { href: '#layers', label: 'Five layers' },
  { href: '#bench', label: 'Six modules' },
  { href: '#review', label: 'Verification' },
  { href: '#economics', label: 'Economics' },
  { href: '#research', label: 'Research' },
  { href: '#impact', label: 'Impact' },
] as const

/** The section under the reading line, so the header can mark where the visitor is. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    let raf = 0
    const measure = () => {
      raf = 0
      const line = window.innerHeight * .42
      let next: string | null = null
      let bestTop = -Infinity
      for (const { href } of navItems) {
        const top = document.getElementById(href.slice(1))?.getBoundingClientRect().top
        if (top !== undefined && top <= line && top > bestTop) {
          bestTop = top
          next = href
        }
      }
      // The finale sits below Impact; past the end of Impact nothing in the header is current.
      const finale = document.getElementById('finale')?.getBoundingClientRect().top
      if (finale !== undefined && finale <= line) next = null
      setActive(next)
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(measure) }
    // No measuring during the first load: the page starts at the top (nothing current), and any jump
    // to a chapter fires a scroll event that measures then.
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule) }
  }, [])
  return active
}

export function SiteHeader({ onOpenStudio, onStudioIntent }: { onOpenStudio: () => void; onStudioIntent: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuToggle = useRef<HTMLButtonElement>(null)
  const active = useActiveSection()

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuToggle.current?.focus()
      }
    }}>
      <div className="studio-container header-inner">
        <a className="brand-wordmark" href="#overview" onClick={() => setMenuOpen(false)}>
          <img src="/mark.svg" width="26" height="26" alt="" />
          <span>PatternCompile<span className="brand-ai">-AI</span></span>
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          {navItems.map((item) => <a key={item.href} href={item.href} aria-current={active === item.href ? 'location' : undefined}>{item.label}</a>)}
        </nav>

        <div className="header-actions">
          <a className="header-repo" href={repositoryUrl} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a className="header-studio-cta" href="#prototype" aria-label="Pattern Studio" onPointerEnter={onStudioIntent} onFocus={onStudioIntent} onClick={(event) => {
            event.preventDefault()
            onOpenStudio()
          }}>
            <span>Pattern Studio</span><ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button type="button" className="mobile-nav-toggle" ref={menuToggle}
            aria-expanded={menuOpen} aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={(event) => {
              setMenuOpen(!menuOpen)
              if (!menuOpen) event.currentTarget.focus({ preventScroll: true })
            }}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <nav id="mobile-nav-drawer" className="mobile-nav-drawer" aria-label="Mobile navigation" hidden={!menuOpen}>
        {navItems.map((item) => <a key={item.href} href={item.href} aria-current={active === item.href ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
        <a href={repositoryUrl} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
          GitHub repository <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}
