import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { PremierePlate } from './PressDrawings'

export function CinematicHero() {
  return (
    <section id="overview" className="press-hero" aria-labelledby="hero-heading">
      <span id="home" className="press-anchor" aria-hidden="true" />
      <div className="press-wrap premiere">
        <div className="premiere-copy">
          <p className="press-kicker premiere-kicker">AetherMIND 2026 <span>Industry &amp; Enterprise Automation</span></p>
          <p className="prototype-flag">Round 1 / Concept prototype</p>
          <h1 id="hero-heading">From design.<br />To verified <em>production.</em></h1>
          <p className="premiere-lede">AI-assisted garment pattern engineering and fabric optimization for Bangladesh’s export industry.</p>
          <div className="press-actions">
            <a className="press-button" href="#studio-reveal">Explore the compiler <ArrowDownRight size={19} aria-hidden="true" /></a>
            <a className="press-link" href="#research">View research <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <p className="premiere-scope">A static walkthrough with prepared examples. Verified production is the proposed goal. Physical validation is planned.</p>
        </div>
        <PremierePlate />
      </div>
      <div className="press-wrap premiere-index">
        <span>01 / 07 <strong>Product reveal</strong></span>
        <span>UN SDG 12 / TARGET 12.5</span>
        <a href="#how-it-works">Sample-room workflow <ArrowDownRight size={15} aria-hidden="true" /></a>
      </div>
    </section>
  )
}
