import { backCut, backSeam, bandCut, draftDetail, frontCut, frontSeam, sleeveCut, sleeveSeamline, toPath } from './geometry'

export type CutPiece = 'front' | 'back' | 'sleeve' | 'band'

const cut = { front: toPath(frontCut()), back: toPath(backCut()), sleeve: toPath(sleeveCut), band: toPath(bandCut) }
const seam = { front: toPath(frontSeam()), back: toPath(backSeam()), sleeve: sleeveSeamline, band: draftDetail.band.seam }

/** Size of each cut piece in millimetres: [left, top, width, height]. */
export const cutBox: Record<CutPiece, readonly [number, number, number, number]> = {
  front: [-270, -4, 540, 719],
  back: [-270, -4, 540, 719],
  sleeve: [-196, 0, 392, 240],
  band: [-190, -26, 380, 52],
}

/**
 * One cut piece from the shared millimetre geometry (the same drawing as the
 * landing film and Pattern Studio): cut line, seamline, notches and grain.
 */
export function CutInk({ piece }: { piece: CutPiece }) {
  const detail = draftDetail[piece]
  return <>
    <path className="plate-outline" d={cut[piece]} />
    <path className="plate-seam" d={seam[piece]} />
    <path className="plate-accent" d={detail.notches} />
    <path className="plate-grain" d={detail.grain} />
  </>
}
