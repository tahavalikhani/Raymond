// Copies the static build into preview/ with relative paths, so the site can be
// opened from any folder (or hosted as a claude.ai artifact preview).
import { cpSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, extname } from 'node:path';

const src = 'dist';
const out = 'preview';
rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

for (const file of walk(out)) {
  const ext = extname(file);
  if (!['.html', '.css', '.js'].includes(ext)) continue;
  let s = readFileSync(file, 'utf8');
  // Files in _astro/ sit one level down; everything else is at the root.
  const up = file.includes('/_astro/') ? '../' : './';
  s = s.replace(/(["'(])\/(_astro|fonts)\//g, `$1${up}$2/`)
       .replace(/(["'(])\/favicon\.svg/g, `$1${up}favicon.svg`)
       .replace(/href="#/g, 'href="#');
  if (ext === '.html' && !s.includes('claude:search')) {
    // Description for the claude.ai artifact gallery (preview only, not the live site).
    s = s.replace('</title>', '</title><meta name="claude:search" content="Website preview for Raymond, a dealer of imported cars in free trade zones. A dark, Persian right-to-left landing page whose hero shows the brand letter R drawn as a night road with moving red and white light trails. Car dealership homepage, automotive landing page.">');
  }
  writeFileSync(file, s);
}
console.log('preview/ ready');
