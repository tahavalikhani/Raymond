// Brand mark D ("Racing Line"): the letter R drawn as one continuous road.
// Coordinates come from the logo files in brand/logo/shortlist-red-black.
export const TRACK =
  'M 44 214 L 44 70 C 44 46 58 34 84 34 L 120 34 C 156 34 176 56 176 84 C 176 113 155 132 122 132 L 92 132 C 82 132 80 140 88 148 L 140 204 C 148 212 156 214 168 214 L 214 214';

// The road is drawn upright, then slanted 12° so the letter leans forward.
export const MARK_TRANSFORM = 'translate(30,-20) skewX(-12)';

/** The start line: a 3x2 checker across the bottom of the stem. */
export function startLine(a: string, b: string): { x: number; y: number; fill: string }[] {
  const cells = [];
  for (let r = 0; r < 2; r++)
    for (let c = 0; c < 3; c++) cells.push({ x: 35 + c * 6, y: 186 + r * 6, fill: (r + c) % 2 ? b : a });
  return cells;
}
