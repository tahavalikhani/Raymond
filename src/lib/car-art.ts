// Placeholder line-art side profiles (front facing left), drawn for the preview.
// Replace with real photos of delivered cars later. viewBox 0 0 640 240, ground y=200.
export type CarShape = 'coupe' | 'boxy' | 'suv' | 'sedan';

interface Profile { body: string; lines: string; head: string; tail: string; wheels: string }

function wheel(cx: number, cy = 160, r = 38): string {
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}"/><circle cx="${cx}" cy="${cy}" r="${r - 12}"/><circle cx="${cx}" cy="${cy}" r="4"/>`;
  for (let i = 0; i < 5; i++) {
    const a = ((i * 72 - 90) * Math.PI) / 180;
    s += `<path d="M${(cx + Math.cos(a) * 6).toFixed(1)} ${(cy + Math.sin(a) * 6).toFixed(1)} L${(cx + Math.cos(a) * (r - 13)).toFixed(1)} ${(cy + Math.sin(a) * (r - 13)).toFixed(1)}"/>`;
  }
  return s;
}

export const profiles: Record<CarShape, Profile> = {
  coupe: {
    body: 'M58 182 C46 168 48 150 70 142 L158 128 C196 122 228 106 258 92 C300 72 362 68 404 76 C452 86 502 110 542 130 C574 142 594 152 596 168 L594 182 L520 182 A46 46 0 1 0 440 182 L206 182 A46 46 0 1 0 126 182 Z',
    lines: 'M262 120 C296 92 352 84 392 88 C428 92 462 106 492 122 Z M392 88 L392 121 M150 152 C260 146 430 146 566 152 M266 124 L270 178 M432 124 L436 150',
    head: 'M62 150 L92 146', tail: 'M584 150 L596 158',
    wheels: wheel(166) + wheel(480),
  },
  boxy: {
    body: 'M62 182 L58 128 L66 112 L206 106 L230 56 L522 52 L540 58 L548 112 L552 182 L510 182 A46 46 0 1 0 430 182 L192 182 A46 46 0 1 0 112 182 Z',
    lines: 'M240 64 L514 60 L516 104 L232 106 Z M330 62 L330 106 M424 61 L424 105 M226 112 L226 176 M332 110 L332 176 M428 110 L428 176 M66 132 L206 130 M552 96 L574 96 L574 168 L552 168',
    head: 'M60 124 C64 118 74 118 76 124 C74 130 64 130 60 124 Z', tail: 'M546 122 L546 150',
    wheels: wheel(152) + wheel(470),
  },
  suv: {
    body: 'M60 172 C52 160 50 132 54 118 C56 108 62 104 74 102 L214 94 C236 80 256 66 280 58 L520 54 C548 54 562 62 570 76 L582 104 L586 140 L584 172 L534 172 A50 50 0 1 0 438 172 L208 172 A50 50 0 1 0 112 172 Z',
    lines: 'M290 66 L518 62 C540 62 552 72 558 90 L286 98 C272 94 276 76 290 66 Z M392 64 L394 96 M478 63 L480 94 M282 104 L286 166 M398 102 L400 166 M60 124 C220 118 420 114 582 116 M210 160 L436 160',
    head: 'M58 112 L98 108', tail: 'M578 98 L583 126',
    wheels: wheel(160, 158, 42) + wheel(486, 158, 42),
  },
  sedan: {
    body: 'M56 180 C46 168 46 140 58 132 L72 124 L220 112 C250 96 280 80 318 74 C370 68 420 70 452 82 C478 92 500 106 516 116 L588 124 C598 128 602 140 600 156 L596 180 L523 180 A42 42 0 1 0 445 180 L201 180 A42 42 0 1 0 123 180 Z',
    lines: 'M234 118 C262 100 290 86 322 82 C366 78 412 80 440 90 C462 98 480 108 492 116 Z M372 80 L374 117 M232 122 L236 174 M376 120 L378 174 M64 146 C240 140 420 138 596 142',
    head: 'M60 136 L102 130', tail: 'M590 130 L600 138',
    wheels: wheel(162, 164, 36) + wheel(484, 164, 36),
  },
};
