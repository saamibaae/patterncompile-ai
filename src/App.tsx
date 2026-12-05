import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { CinematicHero } from './components/CinematicHero'
import { EditorialSections } from './components/EditorialSections'
import { projectTitle } from './examples'
import { SiteHeader } from './components/SiteHeader'
import type { StudioView } from './Workspace'

const Workspace = lazy(() => import('./Workspace').then(({ Workspace }) => ({ default: Workspace })))

interface StudioSeed {
  exampleId: string
  view: StudioView
  nonce: number
}

export function App() {
  const [dark, setDark] = useState(false)
  const [workspace, setWorkspace] = useState(() => window.location.hash === '#prototype')
  const [studioSeed, setStudioSeed] = useState<StudioSeed>({
    exampleId: 'crew',
    view: 'pattern',
    nonce: 0,
  })
  const mainRef = useRef<HTMLElement>(null)
  const previousRoute = useRef(workspace)
  const initialLanding = useRef(!workspace)

  useEffect(() => {
    function onHashChange() {
      setWorkspace(window.location.hash === '#prototype')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.title = workspace
      ? 'Pattern Studio | PatternCompile-AI'
      : projectTitle
    if (initialLanding.current) {
      initialLanding.current = false
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
      if (!navigation || navigation.type === 'navigate') {
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
      }
    }
    if (previousRoute.current === workspace) return
    previousRoute.current = workspace
    const target = workspace ? null : document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [workspace])

  function openStudio(exampleId = 'crew', view: StudioView = 'pattern') {
    setStudioSeed((prev) => ({ exampleId, view, nonce: prev.nonce + 1 }))
    if (window.location.hash !== '#prototype') {
      window.location.hash = '#prototype'
    }
    setWorkspace(true)
  }

  function returnToLanding() {
    window.location.hash = '#overview'
    setWorkspace(false)
  }

  const themeControl = (
    <button
      className="theme-button"
      type="button"
      aria-label={dark ? 'Switch to light drafting theme' : 'Switch to dark carbon theme'}
      onClick={() => setDark(!dark)}
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  )

  return (
    <div
      className={workspace ? 'site in-studio' : 'site in-showcase'}
      data-theme={workspace ? (dark ? 'dark' : 'light') : 'carbon'}
    >
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          mainRef.current?.focus()
          if (!workspace) mainRef.current?.scrollIntoView()
        }}
      >
        Skip to content
      </a>

      {workspace ? (
        <Suspense fallback={<main id="main-content" className="studio-loading" tabIndex={-1} ref={mainRef}>Opening Pattern Studio…</main>}>
          <Workspace
            key={studioSeed.nonce}
            mainRef={mainRef}
            themeControl={themeControl}
            initialExampleId={studioSeed.exampleId}
            initialView={studioSeed.view}
            onReturn={returnToLanding}
          />
        </Suspense>
      ) : (
        <>
          <SiteHeader onOpenStudio={() => openStudio('crew', 'pattern')} />
          <main id="main-content" ref={mainRef} tabIndex={-1}>
            <CinematicHero />
            <EditorialSections onOpenStudio={openStudio} />
          </main>
        </>
      )}
    </div>
  )
}
