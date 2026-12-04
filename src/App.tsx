import { useEffect, useRef, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { CinematicHero } from './components/CinematicHero'
import { EditorialSections } from './components/EditorialSections'
import { GarmentStoryStage } from './components/GarmentStoryStage'
import { SiteHeader } from './components/SiteHeader'
import { Workspace } from './Workspace'
import type { StudioView } from './Workspace'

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
      : 'PatternCompile-AI | From Sketch. To Structure.'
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
        <Workspace
          key={studioSeed.nonce}
          mainRef={mainRef}
          themeControl={themeControl}
          initialExampleId={studioSeed.exampleId}
          initialView={studioSeed.view}
          onReturn={returnToLanding}
        />
      ) : (
        <>
          <SiteHeader onOpenStudio={() => openStudio('crew', 'pattern')} />
          <main id="main-content" ref={mainRef} tabIndex={-1}>
            <CinematicHero onOpenStudio={() => openStudio('crew', 'pattern')} />
            <GarmentStoryStage
              onOpenStudioExample={(exampleId, view = 'pattern') => openStudio(exampleId, view)}
            />
            <EditorialSections
              onOpenStudio={() => openStudio('crew', 'pattern')}
              onOpenStudioExample={(exampleId, view = 'pattern') => openStudio(exampleId, view)}
            />
          </main>
        </>
      )}
    </div>
  )
}
