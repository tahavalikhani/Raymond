// Builds the two traffic lanes of the hero road from the brand mark's centre line.
// Runs at build time only; the browser receives plain path strings.
type Pt = [number, number];

const unit = (x: number, y: number): Pt => {
  const l = Math.hypot(x, y) || 1;
  return [x / l, y / l];
};

/** Samples the centre line (M, L and C commands only) as points with their direction. */
function sample(d: string, steps = 24): { p: Pt; t: Pt }[] {
  const nums = (d.match(/[MLC]|-?\d*\.?\d+/g) ?? []) as string[];
  const out: { p: Pt; t: Pt }[] = [];
  let cur: Pt = [0, 0];
  for (let i = 0; i < nums.length; ) {
    const cmd = nums[i++];
    const n = () => Number(nums[i++]);
    if (cmd === 'M') cur = [n(), n()];
    else if (cmd === 'L') {
      const end: Pt = [n(), n()];
      const t = unit(end[0] - cur[0], end[1] - cur[1]);
      out.push({ p: cur, t }, { p: end, t });
      cur = end;
    } else if (cmd === 'C') {
      const c1: Pt = [n(), n()], c2: Pt = [n(), n()], end: Pt = [n(), n()];
      for (let k = 0; k <= steps; k++) {
        const s = k / steps, u = 1 - s;
        const p: Pt = [
          u * u * u * cur[0] + 3 * u * u * s * c1[0] + 3 * u * s * s * c2[0] + s * s * s * end[0],
          u * u * u * cur[1] + 3 * u * u * s * c1[1] + 3 * u * s * s * c2[1] + s * s * s * end[1],
        ];
        const dx = 3 * u * u * (c1[0] - cur[0]) + 6 * u * s * (c2[0] - c1[0]) + 3 * s * s * (end[0] - c2[0]);
        const dy = 3 * u * u * (c1[1] - cur[1]) + 6 * u * s * (c2[1] - c1[1]) + 3 * s * s * (end[1] - c2[1]);
        out.push({ p, t: unit(dx, dy) });
      }
      cur = end;
    }
  }
  return out;
}

/**
 * A lane parallel to the centre line.
 * offset > 0 is the right-hand lane for traffic driving from the start line to the end.
 * reverse = true makes the path run the other way, for oncoming traffic.
 */
export function lane(d: string, offset: number, reverse = false, trimEnd = 0): string {
  let pts = sample(d).map(({ p, t }) => [p[0] - t[1] * offset, p[1] + t[0] * offset] as Pt);
  pts = pts.filter((p, i) => i === 0 || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 0.25);
  if (reverse) pts.reverse();
  // Shorten the lane by trimEnd units, so a car driving it stops before the end.
  for (let left = trimEnd; left > 0 && pts.length > 2; ) {
    const [a, b] = [pts[pts.length - 2], pts[pts.length - 1]];
    const seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (seg <= left) { pts.pop(); left -= seg; continue; }
    const k = (seg - left) / seg;
    pts[pts.length - 1] = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    left = 0;
  }
  return 'M' + pts.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' L');
}
