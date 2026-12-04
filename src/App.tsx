import { useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Boxes, ClipboardCheck, Factory, GitBranch, Github, Layers3, Leaf, Moon, PencilRuler, ScanLine, Sun } from 'lucide-react'
import { PatternBoard, Sketch } from './Illustrations'
import { eventUrl, repositoryUrl, sdgUrl } from './links'
import { Workspace } from './Workspace'

const workflow = [
  { title: 'Specify the garment', description: 'Start with a flat sketch, garment measurements and fabric constraints.', icon: PencilRuler },
  { title: 'Draft editable pieces', description: 'A proposed vision model identifies style details. GarmentCode supplies the parametric structure.', icon: Layers3 },
  { title: 'Review the geometry', description: 'Inspect seam pairs, measurement tolerances and pattern details before handing off the draft.', icon: ClipboardCheck },
]

const architecture = [
  { title: 'Sketch interpretation', text: 'A compact multi-task vision model would identify garment family, neckline and sleeve style, with abstention for uncertain inputs.' },
  { title: 'Parametric drafting', text: 'GarmentCode templates would encode editable panels. A bounded fitting stage would adjust template parameters against the measurement spec.' },
  { title: 'Independent verification', text: 'A separate geometry pass would check closed contours, seam pairs, notches, grainlines and measurement tolerances.' },
  { title: 'Optional marker planning', text: 'Accepted pieces could enter a separate fabric layout step with roll-width, orientation and spacing constraints.' },
]

function Brand() {
  return <a className="brand" href="#home"><img src="/mark.svg" alt="" width="34" height="34" /><span>PatternCompile<span className="brand-accent">.AI</span></span></a>
}

export function App() {
  const [dark, setDark] = useState(false)

  return (
    <div id="home" className="site" data-theme={dark ? 'dark' : 'light'}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav aria-label="Main navigation">
            <a href="#workflow">Workflow</a><a href="#prototype">Prototype</a><a href="#architecture">Architecture</a><a href="#impact">Impact</a>
          </nav>
          <div className="header-actions">
            <button className="icon-button" type="button" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <a className="button primary header-cta" href="#prototype">Open prototype <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow"><span className="status-dot" /> AETHERMIND 2026 · ROUND 1</p>
              <h1>From sketch to<br className="desktop-break" /> <span>cutting pattern.</span></h1>
              <p className="hero-description">A proposed garment engineering workspace for turning flat sketches and measurement specs into editable, reviewable cutting patterns.</p>
              <div className="hero-actions">
                <a className="button primary" href="#prototype">Explore the prototype <ArrowUpRight size={18} /></a>
                <a className="button secondary" href="#workflow">See how it works <ArrowDown size={17} /></a>
              </div>
              <p className="hero-track"><Factory size={16} /> Industry and Enterprise Automation <span>·</span> SDG 12.5</p>
            </div>
            <figure className="hero-figure">
              <div className="hero-board">
                <div className="hero-board-top">
                  <div><Layers3 size={17} /> PATTERN STUDY</div><span><span className="status-dot" /> ILLUSTRATIVE</span>
                </div>
                <div className="hero-art">
                  <div className="hero-sketch"><span>FLAT SKETCH</span><Sketch kind="tee" decorative /><span>CREW NECK / KNIT</span></div>
                  <ArrowRight className="art-arrow" size={20} aria-hidden="true" />
                  <div className="hero-drawing"><PatternBoard labels={['FRONT', 'BACK', 'SLEEVE', 'BAND']} selected={0} /></div>
                </div>
                <div className="hero-board-bottom"><span><span className="legend-square" /> Pattern outline</span><span>PREPARED SAMPLE</span></div>
              </div>
              <figcaption>Illustrative knit-top study · AI-assisted vector artwork</figcaption>
            </figure>
          </div>
        </section>

        <section id="workflow" aria-labelledby="workflow-heading" className="section">
          <div className="container">
            <div className="section-intro split-intro">
              <div><p className="eyebrow"><GitBranch size={15} /> PROPOSED WORKFLOW</p><h2 id="workflow-heading">Bring pattern review<br className="desktop-break" /> upstream.</h2></div>
              <p>When sketches and measurement sheets are handed off separately, sample-room teams have to reconcile design intent as they draft. PatternCompile-AI proposes a shared workspace for reviewing measurements, pattern geometry and exceptions before sample cutting.</p>
            </div>
            <ol className="workflow-grid" role="list">
              {workflow.map(({ title, description, icon: Icon }) => <li key={title}><span className="feature-icon"><Icon size={23} /></span><h3>{title}</h3><p>{description}</p></li>)}
            </ol>
          </div>
        </section>

        <Workspace />

        <section id="architecture" aria-labelledby="architecture-heading" className="section architecture-section">
          <div className="container">
            <div className="section-intro split-intro">
              <div><p className="eyebrow"><Boxes size={16} /> PROPOSED ARCHITECTURE</p><h2 id="architecture-heading">From visual cues<br className="desktop-break" /> to checkable geometry.</h2></div>
              <p>The proposed system uses learned garment attributes to select editable templates, then gives patternmakers a separate review of the resulting geometry.</p>
            </div>
            <ol className="architecture-grid" role="list">
              {architecture.map(({ title, text }, index) => <li key={title}><span className="stage">{'0' + (index + 1)}</span><h3>{title}</h3><p>{text}</p></li>)}
            </ol>
          </div>
        </section>

        <section id="impact" aria-labelledby="impact-heading" className="section">
          <div className="container impact-grid">
            <article className="impact-card">
              <p className="eyebrow"><Factory size={17} /> INDUSTRY &amp; BUSINESS</p>
              <h2 id="impact-heading">Designed for the sample room.</h2>
              <p>Initial users would be patternmakers and sample-room coordinators in Bangladesh’s knitwear factories. Buying houses and independent pattern studios are possible follow-on users.</p>
              <p>We propose paid factory pilots, followed by a site subscription with onboarding and CAD compatibility support. Buyer interviews and pilot data would test willingness to pay.</p>
            </article>
            <article className="impact-card sustainability">
              <p className="eyebrow"><Leaf size={17} /> SDG 12 · TARGET 12.5</p>
              <h2>Measure waste at the cutting table.</h2>
              <p>Earlier spec checks could prevent avoidable recuts. An optional marker comparison could test whether the same cut order consumes less fabric.</p>
              <p>In a pilot, weigh offcuts and record recut fabric per accepted garment against matched factory jobs.</p>
              <a className="text-button" href={sdgUrl}>UN Sustainable Development Goal 12 <ArrowUpRight size={17} /></a>
            </article>
          </div>
        </section>

        <section id="roadmap" aria-labelledby="roadmap-heading" className="section roadmap-section">
          <div className="container roadmap-grid">
            <div><p className="eyebrow"><ScanLine size={16} /> TEAM &amp; ROADMAP</p><h2 id="roadmap-heading">The path to a working pilot.</h2><p>PatternCompile-AI is the AetherMIND 2026 project team’s proposal for intelligent garment pattern engineering and manufacturing optimization. Team member details are pending publication approval.</p></div>
            <ol className="milestones" role="list">
              <li><span>ROUND 1 · DEC 4–5</span><h3>Static concept &amp; judge walkthrough</h3><p>Prepared sketches, pattern views and verification examples.</p></li>
              <li><span>BUILD WEEK · DEC 11–20</span><h3>Core engineering &amp; validation</h3><p>Start with knit-top templates, then test attribute recognition, fitting, verification and export.</p></li>
              <li><span>DEMO DAY · DEC 21</span><h3>Show the validated scope</h3><p>Demonstrate accepted examples and document limits and failed cases.</p></li>
            </ol>
          </div>
        </section>
        <section aria-label="Project links" className="container source-band">
          <div><Github size={24} /><div><h2>Project repository</h2><p>Round 1 frontend source, architecture and competition documentation.</p></div></div>
          {repositoryUrl ? <a className="button secondary" href={repositoryUrl}>View GitHub <ArrowUpRight size={17} /></a> : <span className="chip">Publication pending</span>}
        </section>
      </main>
      <footer className="container site-footer">
        <Brand />
        <a href={eventUrl}>AetherMIND 2026 <ArrowUpRight size={14} /></a>
        <span className="art-credit">AI-assisted illustrations and branding</span>
        <a href="#home">Back to top <ArrowDownRight className="back-arrow" size={15} /></a>
      </footer>
    </div>
  )
}
