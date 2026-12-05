import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { ActRail } from './components/ActRail'
import { GarmentFilm } from './film/GarmentFilm'
import { projectTitle } from './examples'
import { SiteHeader } from './components/SiteHeader'
import { installLinkNavigation, whenMounted } from './nav'
import type { StudioView } from './Workspace'

function loadWorkspace() {
  return import('./Workspace').then(({ Workspace }) => ({ default: Workspace }))
}

const Workspace = lazy(loadWorkspace)

function loadSections() {
  return import('./components/EditorialSections').then(({ EditorialSections }) => ({ default: EditorialSections }))
}

const EditorialSections = lazy(loadSections)

interface StudioSeed {
  exampleId: string
  view: StudioView
  nonce: number
}

export function App() {
  const [dark, setDark] = useState(false)
  const [workspace, setWorkspace] = useState(() => typeof window !== 'undefined' && window.location.hash === '#prototype')
  const [studioSeed, setStudioSeed] = useState<StudioSeed>({
    exampleId: 'crew',
    view: 'pattern',
    nonce: 0,
  })
  const mainRef = useRef<HTMLElement>(null)
  const previousRoute = useRef(workspace)

  useEffect(() => {
    if (workspace) return
    return installLinkNavigation((hash) => hash === '#prototype' || hash === '#main-content')
  }, [workspace])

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
    if (previousRoute.current === workspace) return
    previousRoute.current = workspace
    mainRef.current?.focus({ preventScroll: true })
    const id = workspace ? '' : window.location.hash.slice(1)
    if (!id) { window.scrollTo(0, 0); return }
    // Back from the Studio the landing remounts; chapters below the film arrive a frame or more later.
    const target = document.getElementById(id)
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else { window.scrollTo(0, 0); whenMounted(id, (el) => el.scrollIntoView({ behavior: 'instant' })) }
  }, [workspace])

  useEffect(() => {
    const hash = window.location.hash
    if (!hash || hash === '#prototype') return
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    // Back/forward restores its own position; a fresh load or a refresh goes to the anchor.
    if (navigation && navigation.type === 'back_forward') return
    const find = () => document.getElementById(hash.slice(1))
    const align = () => find()?.scrollIntoView({ behavior: 'instant' })
    // Chapters below the film load as a separate chunk, so wait for the target to mount.
    let tries = 0
    const settle = () => {
      if (controller.signal.aborted) return
      if (find()) align()
      else if (tries++ < 240) requestAnimationFrame(settle)
    }
    // The first font swap can move deep links past their original anchor.
    const controller = new AbortController()
    const cancel = () => controller.abort()
    void loadSections()
    settle()
    for (const event of ['wheel', 'pointerdown', 'keydown', 'touchstart']) {
      window.addEventListener(event, cancel, { passive: true, signal: controller.signal })
    }
    void document.fonts.ready.then(() => {
      if (!controller.signal.aborted && window.location.hash === hash) align()
    })
    return cancel
  }, [])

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
        <Suspense fallback={
          <main id="main-content" className="studio-loading" tabIndex={-1} ref={mainRef}>
            <a href="#overview" className="studio-return" onClick={(event) => {
              event.preventDefault()
              returnToLanding()
            }}>← Overview</a>
            <div className="studio-loading-card">
              <img src="/mark.svg" width="42" height="42" alt="" />
              <h1>Pattern Studio</h1>
              <p role="status">Opening the prepared workspace…</p>
            </div>
          </main>
        }>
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
          <SiteHeader onOpenStudio={() => openStudio('crew', 'pattern')} onStudioIntent={() => { void loadWorkspace().catch(() => {}) }} />
          <main id="main-content" ref={mainRef} tabIndex={-1}>
            <GarmentFilm onOpenStudio={() => openStudio('crew', 'pattern')} />
            <Suspense fallback={<div className="sections-loading" />}>
              <EditorialSections onOpenStudio={openStudio} />
            </Suspense>
          </main>
          <ActRail />
        </>
      )}
    </div>
  )
}
