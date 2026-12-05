import { backRib, backSeam, frontSeam, sleeveCloth, stitches, toPath } from './geometry'

/** Line drawing of the tee as a technical flat, in garment millimetres (x -415..415, y -2..702). */
export function Flat({ back = false, className }: { back?: boolean; className?: string }) {
  return <g className={className}>
    <path d={toPath(back ? backSeam() : frontSeam())} />
    <path d={toPath(sleeveCloth)} />
    <path d={toPath(sleeveCloth)} transform="scale(-1 1)" />
    <path d={back ? backRib : stitches.neckSeam + 'M-80-2C-76 112 76 112 80-2'} className="flat-detail" />
    <path d={stitches.hem + stitches.sleeveHems} className="flat-stitch" />
  </g>
}
