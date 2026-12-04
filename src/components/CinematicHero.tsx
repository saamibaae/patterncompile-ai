import { ArrowDown, ArrowUpRight, Layers3 } from 'lucide-react'
import { studioPieces } from './garmentAssets'

export function CinematicHero({ onOpenStudio }: { onOpenStudio: () => void }) {
  return (
    <section className="hero-stage" id="overview" aria-labelledby="hero-headline">
      <div id="home" className="hero-anchor-alias" aria-hidden="true" />
      <div className="hero-fabric-grain" aria-hidden="true" />
      <div className="studio-container hero-grid">
        <div className="hero-copy">
          <p className="hero-folio">AETHERMIND 2026 · ROUND 1 PROTOTYPE</p>
          <h1 id="hero-headline" className="hero-title">
            From sketch.<br />
            To <em>structure.</em>
          </h1>
          <p className="hero-subtitle">
            AI-assisted garment pattern engineering, designed for Bangladesh’s manufacturing industry.
          </p>
          <div className="hero-actions">
            <a
              className="btn-primary-studio"
              href="#prototype"
              onClick={(e) => {
                e.preventDefault()
                onOpenStudio()
              }}
            >
              <span>Explore the prototype</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a className="btn-secondary-ghost" href="#how-it-works">
              <span>See how it works</span>
              <ArrowDown size={15} aria-hidden="true" />
            </a>
            <a className="btn-skip-sequence" href="#studio-reveal">
              <Layers3 size={14} aria-hidden="true" />
              <span>Skip sequence</span>
            </a>
          </div>
          <p className="hero-honesty-note">
            Round 1 static UI prototype · Demonstrations use prepared illustrative examples; functional AI and drafting algorithms are planned for the Dec 11–20 build.
          </p>
        </div>

        <figure className="hero-plate" aria-label="Illustrative crew-neck knit top engineering study">
          <div className="hero-plate-bar">
            <span>SPEC 01 · CREW-NECK KNIT TOP</span>
            <span>COTTON JERSEY · 150 CM</span>
          </div>
          <div className="hero-plate-canvas">
            <svg
              className="hero-garment-svg"
              viewBox="0 0 510 390"
              role="img"
              aria-label="Illustrative technical flat of a short-sleeve crew-neck knit top with construction references and fixed dimensions"
            >
              <defs>
                <pattern id="hero-cad-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M24 0H0V24" fill="none" stroke="rgba(179,185,190,0.08)" strokeWidth="0.75" />
                </pattern>
                <pattern id="hero-jersey-weave" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
                  <path d="M0 3H6" stroke="rgba(242,239,232,0.045)" strokeWidth="0.8" />
                </pattern>
                <linearGradient id="hero-garment-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#262D37" />
                  <stop offset="55%" stopColor="#1D222B" />
                  <stop offset="100%" stopColor="#14181F" />
                </linearGradient>
              </defs>

              <rect x="0" y="0" width="510" height="390" fill="url(#hero-cad-grid)" />

              {/* Precision corner registration ticks */}
              <path
                d="M22 34V22H34M488 34V22H476M22 356V368H34M488 356V368H476"
                fill="none"
                stroke="rgba(227,141,89,0.45)"
                strokeWidth="1.2"
              />

              <g transform="translate(-14, 0)">
                {/* Subtle ambient ground shadow */}
                <ellipse cx="240" cy="346" rx="112" ry="8" fill="rgba(0,0,0,0.42)" />

                {/* Garment silhouette */}
                <path
                  d={studioPieces.heroFlat.body}
                  fill="url(#hero-garment-fill)"
                  stroke="#EAE4D8"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path d={studioPieces.heroFlat.body} fill="url(#hero-jersey-weave)" />

                {/* Construction seams & rib detail */}
                <path d={studioPieces.heroFlat.collarOuter} fill="none" stroke="#E38D59" strokeWidth="1.25" />
                <path d={studioPieces.heroFlat.collarInner} fill="none" stroke="#EAE4D8" strokeWidth="1.25" />
                <path d={studioPieces.heroFlat.collarRib} fill="none" stroke="rgba(227,141,89,0.55)" strokeWidth="1" />
                <path d={studioPieces.heroFlat.armholes} fill="none" stroke="#9AA3AE" strokeWidth="1.1" strokeDasharray="4 3" />
                <path d={studioPieces.heroFlat.hemTwin} fill="none" stroke="rgba(234,228,216,0.55)" strokeWidth="0.95" strokeDasharray="3 2.5" />
                <path d={studioPieces.heroFlat.cuffs} fill="none" stroke="rgba(234,228,216,0.5)" strokeWidth="0.95" strokeDasharray="3 2.5" />
                <path d={studioPieces.heroFlat.centerAxis} fill="none" stroke="rgba(227,141,89,0.45)" strokeWidth="1" strokeDasharray="4 5" />

                {/* Illustrative millimeter engineering callouts */}
                <g className="hero-callouts">
                  {/* Height caliper */}
                  <path d="M54 30H40M54 337H40M47 30V152M47 214V337" fill="none" stroke="rgba(179,185,190,0.55)" strokeWidth="1" />
                  <text x="47" y="188" textAnchor="middle" transform="rotate(-90 47 188)" fill="#B3B9BE" fontSize="10" fontFamily="var(--mono)">
                    680 MM
                  </text>

                  {/* Chest width caliper */}
                  <path d="M148 352V366M332 352V366M148 359H204M276 359H332" fill="none" stroke="rgba(227,141,89,0.72)" strokeWidth="1" />
                  <text x="240" y="363" textAnchor="middle" fill="#E38D59" fontSize="10" fontFamily="var(--mono)">
                    520 MM HALF
                  </text>

                  {/* Component callout pins */}
                  <circle cx="240" cy="54" r="3" fill="#E38D59" />
                  <path d="M243 54H408" fill="none" stroke="rgba(227,141,89,0.5)" strokeWidth="0.9" />
                  <text x="414" y="57" fill="#EAE4D8" fontSize="9.5" fontFamily="var(--mono)">04 NECKBAND</text>

                  <circle cx="366" cy="118" r="3" fill="#E38D59" />
                  <path d="M369 118H408" fill="none" stroke="rgba(227,141,89,0.5)" strokeWidth="0.9" />
                  <text x="414" y="121" fill="#EAE4D8" fontSize="9.5" fontFamily="var(--mono)">03 SLEEVE</text>

                  <circle cx="282" cy="212" r="3" fill="#E38D59" />
                  <path d="M285 212H408" fill="none" stroke="rgba(227,141,89,0.5)" strokeWidth="0.9" />
                  <text x="414" y="215" fill="#EAE4D8" fontSize="9.5" fontFamily="var(--mono)">01 FRONT</text>
                </g>
              </g>
            </svg>
          </div>
          <figcaption className="hero-plate-foot">
            <span>ILLUSTRATIVE TECHNICAL FLAT · 4 COMPONENTS</span>
            <span>SCALE NOT SPECIFIED</span>
          </figcaption>
        </figure>
      </div>

      <div className="hero-datum-bar">
        <div className="studio-container hero-datum-inner">
          <span>INDUSTRY &amp; ENTERPRISE AUTOMATION</span>
          <span>UN SDG 12 · TARGET 12.5</span>
          <a href="#how-it-works" className="hero-scroll-cue">
            <span>Scroll to deconstruct</span>
            <ArrowDown size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
