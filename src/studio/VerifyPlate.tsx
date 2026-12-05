import { frontCut, frontSeam, toPath } from '../film/geometry'

/**
 * Prepared verification drawing for Pattern Studio: the front piece with the 520 mm target
 * seam, the 515–525 mm band and the chest reading. Side deviation is drawn four times larger,
 * as in the film. Nothing is measured here; it is a fixed illustration of the example.
 */
const EXAGGERATE = 4
const SIDE = (530 - 520) / 2 * EXAGGERATE

export function VerifyPlate({ flagged }: { flagged: boolean }) {
  const e = flagged ? SIDE : 0
  const reading = flagged ? 530 : 520
  const label = flagged
    ? 'Front piece, prepared export: chest 530 mm against 520 ± 5 mm, so the job is on hold. Side deviation drawn four times larger.'
    : 'Front piece, prepared example: chest 520 mm, inside 515 to 525 mm.'
  return (
    <svg className="sv-plate" viewBox="-322 -16 644 712" role="img" aria-label={label} data-hold={flagged}>
      <path className="sv-cut" d={toPath(frontCut(e))} />
      <path className="sv-seam" d={toPath(frontSeam(e))} />
      <path className="sv-band" d="M250 280h20v400h-20zM-250 280h-20v400h20z" />
      {flagged && <path className="sv-over" d={'M260 280H' + (260 + e) + 'V680H260ZM-260 280H' + (-260 - e) + 'V680H-260Z'} />}
      <path className="sv-target" d={toPath(frontSeam())} />
      <path className="sv-chest" d={'M' + (-260 - e) + ' 300H' + (260 + e) + 'M' + (-260 - e) + ' 284v32M' + (260 + e) + ' 284v32'} />
      <rect className="sv-chest-box" x="-86" y="276" width="172" height="48" rx="3" />
      <text className="sv-chest-value" x="0" y="311" textAnchor="middle">{reading} MM</text>
      <text className="sv-note" x="0" y="356" textAnchor="middle">FLAT CHEST · ALLOWED 515–525</text>
      <text className="sv-key" x="0" y="206" textAnchor="middle">GREEN = TARGET 520</text>
      <text className="sv-note" x="0" y="236" textAnchor="middle">{flagged ? 'DEVIATION DRAWN ×4' : 'SEAMS ON TARGET'}</text>
      <g className="sv-stamp" transform="rotate(-4 0 470)">
        <rect x={flagged ? -150 : -200} y="414" width={flagged ? 300 : 400} height="102" rx="4" />
        <text className="sv-stamp-main" x="0" y={flagged ? 468 : 462} textAnchor="middle">{flagged ? 'HOLD' : 'WITHIN TOLERANCE'}</text>
        <text className="sv-stamp-sub" x="0" y="500" textAnchor="middle">{flagged ? '+5 MM OVER LIMIT' : 'PREPARED · TO PATTERNMAKER'}</text>
      </g>
      <text className="sv-piece" x="0" y="590" textAnchor="middle">01 FRONT</text>
      <text className="sv-note" x="0" y="626" textAnchor="middle">CUT 1 · SINGLE JERSEY</text>
    </svg>
  )
}
