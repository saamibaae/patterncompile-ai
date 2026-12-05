import { useId } from 'react'
import { GarmentShell } from './AssembledGarment'
import { FlatInk, PieceInk } from './PressDrawings'
import { studioPieces } from './garmentAssets'

export function TextileArtwork() {
  const id = useId()

  return <svg className="textile-art" viewBox="0 0 820 660" role="img" aria-label="Illustrative layered crew-neck knit tee, with the back technical flat and a 520 millimeter finished-chest guide." focusable="false">
    <defs>
      <radialGradient id={id + '-lamp'} cx=".32" cy=".22" r=".8">
        <stop stopColor="#d4d4ac" stopOpacity=".72" /><stop offset=".39" stopColor="#7c9480" stopOpacity=".55" />
        <stop offset=".78" stopColor="#345143" stopOpacity=".46" /><stop offset="1" stopColor="#283c31" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={id + '-draft'} x1=".12" y1=".13" x2=".77" y2=".85">
        <stop stopColor="#a4b49b" stopOpacity=".3" /><stop offset=".9" stopColor="#52685c" stopOpacity=".07" />
      </linearGradient>
      <pattern id={id + '-grid'} width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M0 0H28V28M14 12v4m-2-2h4" fill="none" stroke="#a1b9a7" strokeOpacity=".24" />
      </pattern>
      <filter id={id + '-shadow'} x="-.25" y="-.25" width="1.6" height="1.6" colorInterpolationFilters="sRGB">
        <feGaussianBlur stdDeviation="13" />
      </filter>
    </defs>

    <g className="textile-environment">
      <path d="M112 74 673 7 820 410 653 632 91 602Z" fill={'url(#' + id + '-lamp)'} />
      <path d="M134 117 680 49 789 524 194 598Z" fill={'url(#' + id + '-draft)'} stroke="#a7bba5" strokeOpacity=".55" />
      <path d="M134 117 680 49 789 524 194 598Z" fill={'url(#' + id + '-grid)'} />
      <path d="M133 137v-20l25-3m499-62 23-3 5 23M193 575l1 23 25-3m540-67 30-4-5-24M165 307l570-71M398 82l71 482" className="hero-plane-ink" />
      <path d="M161 540l597-73m-594 87 597-73M602 59l114 474" className="hero-plane-guide" />
    </g>

    <g className="textile-back-layer">
      <g transform="translate(290 62) rotate(11 244 182) scale(1.18)">
        <FlatInk back />
      </g>
      <path d="M610 82h144m-101 8h101" className="hero-plane-guide" />
      <text className="hero-technical-label" x="754" y="72" textAnchor="end">BACK TECHNICAL FLAT</text>
    </g>

    <g className="textile-front-layer">
      <g transform="translate(17 29) rotate(-8 420 342) scale(1.72)">
        <path d={studioPieces.heroFlat.body} fill="#020b07" opacity=".87" transform="translate(13 20)" filter={'url(#' + id + '-shadow)'} />
        <path d={studioPieces.heroFlat.body} fill="#101e16" stroke="#283d31" strokeWidth="2" transform="translate(3 5)" />
        <GarmentShell />
      </g>
    </g>
    <g className="textile-engineering">
      <g transform="translate(17 29) rotate(-8 420 342) scale(1.72)">
        <path d="M151 169v24m179-24v24m-179-12h179m-174-4-5 4 5 4m169-8 5 4-5 4" className="hero-caliper" pathLength="1" />
        <rect x="214" y="171" width="52" height="20" rx="2" fill="#13261b" />
        <text x="240" y="184" textAnchor="middle" className="hero-technical-label hero-width-label">520 MM</text>
      </g>
      <path d="M419 141 508 117h59m71 127 60 69h76" className="hero-plane-ink" />
      <circle cx="419" cy="141" r="3.5" /><circle cx="638" cy="244" r="3.5" />
      <text x="573" y="111" className="hero-technical-label">RIB NECK</text>
      <text x="776" y="304" className="hero-technical-label" textAnchor="end">SET-IN SLEEVE</text>
    </g>
  </svg>
}

export function ProofArtwork() {
  const id = useId()
  return <svg className="proof-art" viewBox="0 0 690 565" role="img" aria-label="The same crew-neck tee shown half in jersey and half in drafting ink, surrounded by its five pattern pieces and a finished-chest inspection guide." focusable="false">
    <defs>
      <pattern id={id + '-proof-grid'} width="22" height="22" patternUnits="userSpaceOnUse">
        <path d="M22 0H0V22M9 11h4m-2-2v4" fill="none" stroke="#799487" strokeOpacity=".25" />
      </pattern>
      <pattern id={id + '-selvedge'} width="6" height="6" patternUnits="userSpaceOnUse">
        <path d="M-1 1 1-1M0 6l6-6m-1 7 2-2" fill="none" stroke="#97b6a3" strokeOpacity=".36" />
      </pattern>
      <radialGradient id={id + '-field'} cx=".48" cy=".47" r=".56">
        <stop stopColor="#425a4b" /><stop offset=".72" stopColor="#1e3429" /><stop offset="1" stopColor="#14241c" />
      </radialGradient>
      <clipPath id={id + '-half'}><path d="M0 0H240V360H0Z" /></clipPath>
    </defs>
    <rect className="proof-frame" x="10" y="12" width="670" height="540" rx="5" fill={'url(#' + id + '-field)'} />
    <path d="M31 37H659V527H31Z" fill={'url(#' + id + '-proof-grid)'} />
    <path d="M31 485H659V513H31Z" fill={'url(#' + id + '-selvedge)'} />
    <path className="proof-corners" d="M34 67V36h31m560 0h31v31M34 496v31h31m560 0h31v-31M31 485h628m-628 28h628" />
    <g className="proof-orbits">
      <circle cx="345" cy="263" r="206" /><circle cx="345" cy="263" r="179" />
      <path d="M345 43v438m-215-218h431m-348-145 267 292m-269 0 269-292" />
      <path d="M136 263a209 209 0 0 1 72-158m274 316a209 209 0 0 1 -70 41" className="proof-copper-arc" />
    </g>
    <g className="proof-orbit-pieces">
      <g transform="translate(56 106) rotate(-8 49 75) scale(.51)"><PieceInk piece="front" /></g>
      <g transform="translate(527 105) rotate(8 49 75) scale(.51)"><PieceInk piece="back" /></g>
      <g transform="translate(54 325) scale(.56)"><PieceInk piece="sleeve" /></g>
      <g transform="translate(633 325) scale(-.56 .56)"><PieceInk piece="sleeve" /></g>
      <g transform="translate(285 435) scale(.71)"><PieceInk piece="band" /></g>
    </g>
    <g transform="translate(115 72) scale(.9583)">
      <GarmentShell outlined />
      <g className="proof-material" clipPath={'url(#' + id + '-half)'}><GarmentShell /></g>
    </g>
    <g className="proof-metrology">
      <path className="hero-caliper" d="M260 230v42m170-42v42m-170-21h170m-162-5-8 5 8 5m154-10 8 5-8 5" pathLength="1" />
      <rect x="312" y="239" width="66" height="24" rx="2" />
      <text className="hero-technical-label" x="345" y="256" textAnchor="middle">520 MM</text>
      <path className="proof-center" d="M345 67v155m0 56v135M339 80h12m-12 320h12" />
    </g>
    <text className="proof-legend" x="49" y="58">JERSEY + RIB</text>
    <text className="proof-legend" x="641" y="58" textAnchor="end">INDEPENDENT REVIEW</text>
    <text className="proof-legend" x="49" y="505">GRAIN DIRECTION</text>
    <path className="proof-corners" d="M201 499h425l-7-4m7 4-7 4" />
  </svg>
}
