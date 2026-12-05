import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { TextileArtwork } from './TextileArtwork'

export function CinematicHero() {
  return (
    <section id="overview" className="press-hero textile-prologue" aria-labelledby="hero-heading">
      <span id="home" className="press-anchor" aria-hidden="true" />
      <div className="press-wrap prologue-stage">
        <div className="prologue-copy">
          <p className="prototype-flag">Round 1 / Concept prototype</p>
          <h1 id="hero-heading"><span>From design.</span> <span>To verified</span> <em>production.</em></h1>
          <p className="premiere-lede">AI-assisted garment pattern engineering for Bangladesh’s export industry, designed to catch avoidable errors before the first cut.</p>
          <div className="press-actions">
            <a className="press-button" href="#studio-reveal">Explore the compiler <ArrowDownRight size={19} aria-hidden="true" /></a>
            <a className="press-link" href="#research">View research <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <figure className="prologue-artwork">
          <TextileArtwork />
          <figcaption><strong>Crew-neck knit tee</strong><span>AI-assisted textile illustration</span><span>520 mm finished chest</span></figcaption>
        </figure>
        <p className="premiere-scope">Prepared examples illustrate the proposed path to verified production. Physical validation is planned.</p>
      </div>
      <div className="press-wrap premiere-index">
        <span>AetherMIND 2026 <strong>Industry &amp; Enterprise Automation</strong></span>
        <a href="#how-it-works">Sample-room workflow <ArrowDownRight size={15} aria-hidden="true" /></a>
      </div>
    </section>
  )
}
