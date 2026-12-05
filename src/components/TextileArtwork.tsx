import { useId } from 'react'
import { FlatInk, PieceInk } from './PressDrawings'
import { studioPieces } from './garmentAssets'

export function TextileArtwork() {
  const id = useId()
  const { body, armholes, collarOuter, collarRib, hemTwin, cuffs } = studioPieces.heroFlat

  return <svg className="textile-art" viewBox="0 0 820 660" role="img" aria-label="Illustrative knit T-shirt over a back technical flat, with a 520 millimeter finished-chest guide." focusable="false">
    <defs>
      <pattern id={id + 'grid'} width="34" height="34" patternUnits="userSpaceOnUse">
        <path d="M34 0H0V34" fill="none" stroke="#71817b" strokeOpacity=".32" />
        <path d="M17 0v4M0 17h4" stroke="#71817b" strokeOpacity=".6" />
      </pattern>
      <pattern id={id + 'weave'} width="4" height="6" patternUnits="userSpaceOnUse">
        <path d="M.5 0v6M2.5 0v6" stroke="#0c100e" strokeOpacity=".43" />
        <path d="M0 1.6h4M0 4.6h4" stroke="#e0ddc8" strokeOpacity=".24" />
      </pattern>
      <linearGradient id={id + 'cloth'} x2="1" y2=".82" gradientUnits="objectBoundingBox">
        <stop stopColor="#b4ab8e" /><stop offset=".26" stopColor="#696958" />
        <stop offset=".64" stopColor="#3d4940" /><stop offset="1" stopColor="#192821" />
      </linearGradient>
      <linearGradient id={id + 'fold'} x2="1" y2=".3" gradientUnits="objectBoundingBox">
        <stop stopColor="#101c15" stopOpacity=".8" /><stop offset=".46" stopColor="#d3b993" stopOpacity=".25" />
        <stop offset="1" stopColor="#15231c" stopOpacity=".18" />
      </linearGradient>
      <linearGradient id={id + 'paper'} x2="1" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor="#3c4a3b" /><stop offset="1" stopColor="#161f19" />
      </linearGradient>
      <clipPath id={id + 'tee'}><path d={body} /></clipPath>
    </defs>

    <g className="textile-plan">
      <path d="M72 111 663 35 790 518 190 609Z" fill={'url(#' + id + 'paper)'} stroke="#5d6e61" strokeOpacity=".66" />
      <path d="M72 111 663 35 790 518 190 609Z" fill={'url(#' + id + 'grid)'} />
      <path d="M108 127 648 58 758 502 211 583M111 126l120 442m530-64L646 57M158 367l567-74M369 92l119 450" className="textile-guides" />
      <path d="M104 138v-20h20m510-64h22v21M211 559v24h25m520-103v24h-26" className="textile-rule" />
      <g transform="translate(161 83) rotate(-13 240 180) scale(1.48)" className="textile-draft">
        <FlatInk back />
      </g>
    </g>

    <g className="textile-material">
      <g transform="translate(40 81) rotate(-9 380 290) scale(1.62)">
        <path d={body} fill="#030907" opacity=".6" transform="translate(7 14)" />
        <path d={body} fill={'url(#' + id + 'cloth)'} stroke="#ded3ad" strokeOpacity=".75" />
        <g clipPath={'url(#' + id + 'tee)'}>
          <path d="M74 111Q158 87 205 47Q166 105 170 166T150 343H72ZM328 67Q302 132 331 191T327 343H414V37ZM215 65Q190 162 207 248Q221 287 214 338H252Q246 274 236 218T240 67Z" fill={'url(#' + id + 'fold)'} />
          <path d="M149 146Q163 167 174 213T175 338m155-195q-14 30-20 81t7 113M210 65q-22 77-5 145" fill="none" stroke="#d8cda8" strokeOpacity=".14" strokeWidth="4" />
          <path d={body} fill={'url(#' + id + 'weave)'} opacity=".74" />
        </g>
        <path d={collarOuter} fill="none" stroke="#242c23" strokeWidth="6" />
        <path d={collarOuter + collarRib} fill="none" stroke="#d1be99" strokeOpacity=".84" />
        <path d={armholes + hemTwin + cuffs} fill="none" stroke="#e2d8b8" strokeOpacity=".69" strokeDasharray="3 2" />
        <path d={body} pathLength="1" className="textile-contour" />
        <path d="M152 158v22m177-22v22m-177-11h177m-174-4-3 4 3 4m171-8 3 4-3 4" fill="none" stroke="#ffc795" strokeWidth="1" />
        <g className="textile-measure-label">
          <rect x="216" y="159" width="49" height="19" rx="2" fill="#273a30" />
          <text x="240" y="172" textAnchor="middle">520 MM</text>
        </g>
      </g>
    </g>

    <g className="textile-annotations">
      <path d="M406 167l122-54h168M611 252l46 38h45" className="textile-rule" />
      <circle cx="406" cy="167" r="4" /><circle cx="611" cy="252" r="4" />
      <text x="697" y="108" textAnchor="end">RIB NECK</text>
      <text x="702" y="279" textAnchor="end">SET-IN SLEEVE</text>

    </g>
  </svg>
}

export function ProofArtwork() {
  const id = useId()

  return <svg className="proof-art" viewBox="0 0 620 610" role="img" aria-label="Five illustrative pattern pieces on a drafting sheet beside a proposed inspection checkpoint." focusable="false">
    <defs>
      <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M16 0H0V16" fill="none" stroke="#799487" strokeOpacity=".33" />
        <path d="M5 8h7m-4-3v6" fill="none" stroke="#799487" strokeOpacity=".2" />
      </pattern>
      <linearGradient id={id + 'light'} x2="1" y2="1">
        <stop stopColor="#425748" /><stop offset="1" stopColor="#17271e" />
      </linearGradient>
    </defs>
    <g transform="translate(92 55) rotate(-11 220 232)">
      <rect width="436" height="470" rx="3" fill="#07100c" opacity=".55" transform="translate(22 25)" />
      <rect width="436" height="470" rx="3" fill={'url(#' + id + 'light)'} stroke="#87a18f" />
      <rect x="20" y="20" width="396" height="430" fill={'url(#' + id + ')'} stroke="#668374" />
      <path className="proof-corners" d="M20 51V20h31m334 0h31v31M20 419v31h31m334 0h31v-31M218 20v430M20 235h396" />
      <g className="proof-pieces">
        <g transform="translate(36 74) scale(.73)"><PieceInk piece="front" /></g>
        <g transform="translate(251 74) scale(.73)"><PieceInk piece="back" /></g>
        <g transform="translate(45 325) scale(.61)"><PieceInk piece="sleeve" /></g>
        <g transform="translate(228 325) scale(.61)"><PieceInk piece="sleeve" /></g>
        <g transform="translate(163 415) scale(.65)"><PieceInk piece="band" /></g>
      </g>
      <path className="proof-cut-line" pathLength="1" d="M20 322H416" />
      <path className="proof-corners" d="M22 57h105m-105 8h68m276 344h47m-35 10h35" />
    </g>
    <g className="proof-mark" transform="translate(450 436)">
      <circle r="57" /><circle r="47" />
      <path d="M-24 0h48M-24-13v26m48-26v26M-16-7l-8 7 8 7m32-14 8 7-8 7" />
    </g>
  </svg>
}
