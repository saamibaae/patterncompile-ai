/**
 * Pre-authored illustrative vector geometry for the Round 1 cinematic presentation.
 * All paths, dimensions, and specification values are fixed presentation assets
 * aligned with src/examples.ts and docs/. No runtime drafting or measurement
 * computation occurs here.
 */

export const studioPieces = {
  front: {
    cut: 'M31 19 65 6C77 41 114 41 127 6L161 19C150 46 158 70 185 92L194 299Q97 306 0 299L9 92C36 70 43 46 31 19Z',
    seam: 'M38 24 62 14C79 48 114 48 131 14L153 24C145 51 155 79 179 96L187 290Q97 297 7 290L15 96C38 79 48 51 38 24Z',
    details: 'M12 271Q97 278 181 271M10 104l10 2m-6 85 9 1m160-87-9 2m11 84-9 1m-81 95v9',
    grain: 'M97 79V229m-5-143 5-7 5 7m-10 136 5 7 5-7',
  },
  back: {
    cut: 'M30 19 63 6Q98 24 131 6L164 19C153 50 159 72 188 93L196 299Q98 306 0 299L8 93C37 72 42 50 30 19Z',
    seam: 'M39 24 63 14Q98 33 131 14L155 24C148 54 156 81 181 96L189 290Q98 297 7 290L15 96C40 81 48 54 39 24Z',
    details: 'M13 271Q98 278 183 271M11 103l10 2m-10 5 10 2m163-9-10 2m10 5-10 2m-77 175v9',
    grain: 'M98 64V225m-5-154 5-7 5 7m-10 147 5 7 5-7',
  },
  sleeve: {
    cut: 'M0 84C30 73 53 7 88 5 124 4 147 65 182 83L166 134Q92 141 19 133Z',
    seam: 'M9 89C39 76 57 15 88 13 117 12 141 71 174 88L160 127Q92 135 25 126Z',
    details: 'M19 116Q92 125 165 117M49 47l7 6m30-46 1 9m47 27-7 6m11 0-7 6',
    grain: 'M91 39V109m-4-64 4-6 4 6m-8 58 4 6 4-6',
  },
  band: {
    cut: 'M0 0H171V35H0Z',
    seam: 'M6 6H165V29H6Z',
    details: 'M45 0v6m40-6v6m42-6v6m-82 23v6m40-6v6m42-6v6',
    grain: 'M30 17H142m-106-4-6 4 6 4m100-8 6 4-6 4',
  },
  // Curated studio technical flat for Scene 01 hero plate (higher fidelity rib & topstitch detail)
  heroFlat: {
    body: 'M140 52 198 30C214 66 266 66 282 30L340 52 404 114 360 156 328 130 334 334Q240 341 146 334L152 130 120 156 76 114Z',
    collarOuter: 'M192 33C212 76 268 76 288 33',
    collarInner: 'M199 30C216 64 264 64 281 30',
    collarRib: 'M208 48v10m16-7v11m16-9v11m16-11v11m16-13v10',
    armholes: 'M152 130C165 98 158 70 140 52M328 130C315 98 322 70 340 52',
    hemTwin: 'M147 316Q240 323 333 316M147 322Q240 329 333 322',
    cuffs: 'M86 105l44 42M91 100l44 42M394 105l-44 42M389 100l-44 42',
    centerAxis: 'M240 68V328',
  },
} as const
