import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Moon, Sun } from 'lucide-react'
import { DraftingGrid, PatternBoard, Sketch } from './Illustrations'
import { eventUrl, repositoryUrl, sdgUrl } from './links'
import { Workspace } from './Workspace'

const workflow = [
  ['Specify', 'Start with a technical flat, a measurement sheet and known fabric constraints.'],
  ['Draft', 'The proposed model would identify style details and map them to editable GarmentCode templates.'],
  ['Review', 'Inspect seams, measurement deviations and exceptions before handing off a sample pattern.'],
]
const architecture = [
  ['Sketch interpretation', 'A compact multi-task vision model would infer garment family, neckline and sleeve style, with abstention for uncertain inputs.'],
  ['Parametric drafting', 'GarmentCode would provide editable panel geometry. A bounded fitting stage would adjust parameters against the measurement specification.'],
  ['Independent verification', 'A separate geometry pass would check contours, seam pairs, notches, grainlines and measurement tolerances.'],
  ['Optional marker planning', 'Accepted pieces could enter a separate fabric layout step with roll-width, orientation and spacing constraints.'],
]
const roadmap = [
  ['Dec 4–5', 'Round 1', 'Prepared garment studies and a judge walkthrough.'],
  ['Dec 11–20', 'Authorized build', 'Knit-top templates, attribute recognition, fitting, verification and an export test.'],
  ['Dec 21', 'Demo day', 'Demonstrate supported examples and document limitations.'],
]

export function App() {
  const [dark, setDark] = useState(false)
  const [workspace, setWorkspace] = useState(() => window.location.hash === '#prototype')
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
    document.title = workspace ? 'Pattern workspace | PatternCompile-AI' : 'PatternCompile-AI | Garment Pattern Engineering'
    if (previousRoute.current === workspace) return
    previousRoute.current = workspace
    const target = workspace ? null : document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [workspace])

  const themeControl = (
    <button className="theme-button" type="button" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} onClick={() => setDark(!dark)}>
      {dark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  )

  return (
    <div className={workspace ? 'site in-studio' : 'site'} data-theme={dark ? 'dark' : 'light'}>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault()
        mainRef.current?.focus()
        if (!workspace) mainRef.current?.scrollIntoView()
      }}>Skip to content</a>
      {workspace ? <Workspace mainRef={mainRef} themeControl={themeControl} /> : (
        <>
          <header className="masthead" id="home">
            <div className="editorial-width masthead-inner">
              <a className="wordmark" href="#home"><img src="/mark.svg" width="29" height="29" alt="" /><span>PatternCompile<span className="wordmark-ai">-AI</span></span></a>
              <nav className="masthead-nav" aria-label="Main navigation">
                <a href="#workflow">Workflow</a><a href="#architecture">Architecture</a><a href="#impact">Impact</a>
              </nav>
              <div className="masthead-actions">{themeControl}<a className="masthead-cta" href="#prototype">Open prototype <ArrowUpRight size={15} /></a></div>
            </div>
          </header>
          <main id="main-content" ref={mainRef} tabIndex={-1}>
            <section className="cover editorial-width">
              <div className="cover-copy">
                <p className="folio-label">AetherMIND 2026 / Round 1</p>
                <h1>From garment<br className="cover-break" /> sketch to <em>cut.</em></h1>
                <p className="cover-summary">A proposed engineering workspace for turning garment flats and measurement specs into editable, reviewable cutting patterns.</p>
                <div className="cover-actions">
                  <a className="editorial-cta" href="#prototype">Explore the prototype <ArrowUpRight size={17} /></a>
                  <a className="editorial-link" href="#workflow">See how it works <ArrowDown size={15} /></a>
                </div>
              </div>
              <figure className="cover-plate">
                <div className="plate-index"><span>Pattern study</span><span>Jersey crew neck</span></div>
                <div className="plate-art">
                  <DraftingGrid />
                  <div className="plate-sketch"><Sketch kind="tee" decorative /><p>Technical flat</p></div>
                  <div className="plate-pattern"><PatternBoard labels={['Front', 'Back', 'Sleeve pair', 'Neckband']} selected={0} compact /></div>
                </div>
                <figcaption><span>Illustrative drawing · AI-assisted artwork</span><span>Scale unspecified</span></figcaption>
              </figure>
              <div className="cover-foot"><span>Industry and Enterprise Automation</span><span>UN SDG 12 · Target 12.5</span></div>
            </section>

            <section id="workflow" className="editorial-section editorial-width" aria-labelledby="workflow-heading">
              <div className="editorial-heading">
                <p className="folio-label">The workflow</p>
                <h2 id="workflow-heading">A clearer handoff<br /> for the sample room.</h2>
                <p>Patternmakers often reconcile design intent across sketches, measurement sheets and fabric instructions. PatternCompile-AI proposes bringing those references and the first draft into one review.</p>
              </div>
              <ol className="workflow-list" role="list">
                {workflow.map(([title, description], index) => (
                  <li key={title}><span className="item-number">0{index + 1}</span><h3>{title}</h3><p>{description}</p></li>
                ))}
              </ol>
            </section>
            <section id="architecture" className="engineering-band" aria-labelledby="architecture-heading">
              <div className="editorial-section editorial-width">
                <div className="editorial-heading">
                  <p className="folio-label">Proposed architecture</p>
                  <h2 id="architecture-heading">Editable geometry.<br /> Explicit checks.</h2>
                  <p>The proposed system uses learned garment attributes to select editable templates, then gives patternmakers an independent review of the geometry.</p>
                </div>
                <ol className="engineering-list" role="list">
                  {architecture.map(([title, description], index) => <li key={title}><span className="item-number">0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}
                </ol>
              </div>
            </section>
            <section id="impact" className="editorial-width impact-spread" aria-labelledby="impact-heading">
              <article>
                <p className="folio-label">Industry &amp; business</p>
                <h2 id="impact-heading">Designed for the sample room.</h2>
                <p>Initial users would be patternmakers and sample-room coordinators in Bangladesh’s knitwear factories. Buying houses and independent pattern studios are possible follow-on users.</p>
                <p>The proposed commercial model begins with paid factory pilots, followed by a site subscription with onboarding and CAD compatibility support. Buyer interviews and pilot evidence would test willingness to pay.</p>
              </article>
              <article>
                <p className="folio-label">SDG 12 · Target 12.5</p>
                <h2>Measure waste at the cutting table.</h2>
                <p>Earlier specification checks could prevent avoidable recuts. An optional marker comparison could test whether the same cut order consumes less fabric.</p>
                <p>In a pilot, weigh offcuts and record recut fabric per accepted garment against matched factory jobs.</p>
                <a className="editorial-link" href={sdgUrl}>UN Sustainable Development Goal 12 <ArrowUpRight size={16} /></a>
              </article>
            </section>
            <section id="roadmap" className="editorial-section editorial-width roadmap" aria-labelledby="roadmap-heading">
              <div className="editorial-heading"><p className="folio-label">Team &amp; roadmap</p><h2 id="roadmap-heading">From concept to pilot.</h2><p>PatternCompile-AI is the team’s AetherMIND 2026 proposal for intelligent garment pattern engineering and manufacturing optimization. Team member details are pending publication approval.</p></div>
              <ol className="engineering-list" role="list">
                {roadmap.map(([date, title, description]) => <li key={date}><span className="item-number">{date}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}
              </ol>
            </section>
            <section className="editorial-width source-strip" aria-label="Project links">
              <div><h2>Project repository</h2><p>Round 1 frontend source and technical documentation.</p></div>
              <a className="editorial-link" href={repositoryUrl}>View GitHub <ArrowUpRight size={17} /></a>
            </section>
          </main>
          <footer className="editorial-width colophon">
            <a className="wordmark" href="#home">PatternCompile<span className="wordmark-ai">-AI</span></a>
            <a href={eventUrl}>AetherMIND 2026 <ArrowUpRight size={14} /></a>
            <a href="#home">Back to top ↑</a>
          </footer>
        </>
      )}
    </div>
  )
}
