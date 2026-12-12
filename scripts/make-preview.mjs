// Copies the static build into preview/ with relative paths, so the site can be
// opened from any folder (or hosted as a claude.ai artifact preview).
import { cpSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, relative, sep } from 'node:path';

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
  // How deep this file sits below preview/, e.g. cars/x/index.html -> 2.
  const depth = relative(out, file).split(sep).length - 1;
  const up = depth === 0 ? './' : '../'.repeat(depth);
  // "/path", "/path/", "/#hash" -> relative, with index.html for folders.
  s = s.replace(/(href=|src=|url\()(["']?)\/(?!\/)([^"')\s]*)/g, (_m, attr, q, rest) => {
    const [path, hash = ''] = rest.split('#');
    const target = path === '' || path.endsWith('/') ? `${path}index.html` : path;
    return `${attr}${q}${up}${target}${hash ? '#' + hash : ''}`;
  });
  if (ext === '.html' && !s.includes('claude:search')) {
    // Description for the claude.ai artifact gallery (preview only, not the live site).
    s = s.replace('</title>', '</title><meta name="claude:search" content="Website preview for Raymond, a dealer of imported cars in free trade zones. A dark, Persian right-to-left landing page whose hero shows the brand letter R drawn as a night road with a small car driving to the finish line, a showroom of cars, and a page of specifications for each car. Car dealership website.">');
  }
  writeFileSync(file, s);
}
console.log('preview/ ready');
