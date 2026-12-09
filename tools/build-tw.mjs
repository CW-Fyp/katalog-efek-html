// Bina css/tw-banding.css daripada kelas Tailwind dalam js/banding-data.js (Tailwind v4, tanpa CDN).
// Guna: NODE_PATH=<folder node_modules yang ada tailwindcss> node tools/build-tw.mjs
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const ROOT = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const req = createRequire(process.env.TW_FROM || import.meta.url);
const twDir = path.dirname(req.resolve('tailwindcss/package.json'));
const { compile } = await import(path.join(twDir, 'dist/lib.mjs'));
const src = fs.readFileSync(path.join(ROOT, 'js/banding-data.js'), 'utf8');
globalThis.window = {}; eval(src);
const cand = new Set();
for (const c of window.BANDING) for (const v of [c.tw.html, c.tw.js || '']) {
  for (const m of v.matchAll(/class="([^"]+)"/g)) m[1].split(/\s+/).forEach(x => x && cand.add(x));
  for (const m of v.matchAll(/classList\.toggle\('([^']+)'/g)) cand.add(m[1]);
}
const c = await compile('@import "tailwindcss";', { base: twDir, loadStylesheet: async (id, base) => {
  const p = id === 'tailwindcss' ? path.join(twDir, 'index.css') : path.resolve(base, id.replace(/^tailwindcss\//, '') + (id.endsWith('.css') ? '' : '.css'));
  const f = fs.existsSync(p) ? p : path.join(twDir, id.replace(/^tailwindcss\//, ''));
  return { content: fs.readFileSync(f, 'utf8'), base: path.dirname(f), path: f };
}});
const out = c.build([...cand]);
fs.writeFileSync(path.join(ROOT, 'css/tw-banding.css'), '/* Dijana oleh tools/build-tw.mjs (Tailwind CSS v4, MIT) — jangan edit tangan */\n' + out);
console.log('kelas:', cand.size, 'saiz:', (out.length / 1024).toFixed(1), 'KB');
