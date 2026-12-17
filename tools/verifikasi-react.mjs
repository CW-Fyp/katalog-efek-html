// Sahkan semua tab "React + Tailwind" dalam js/*-data.js: bundle dengan esbuild, render SSR dengan React sebenar.
// Guna: cd <folder-kerja-dengan-node_modules> && node /laluan/tools/verifikasi-react.mjs /laluan/repo
// Pakej diperlukan di folder kerja: react react-dom framer-motion lucide-react esbuild (tiada dalam repo; jangan commit node_modules).
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
const req = createRequire(path.join(process.cwd(), 'x.js')); const { build } = req('esbuild');
const repo = path.resolve(process.argv[2] || '.'); const wd = process.cwd();
const out = path.join(wd, '.snip'); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
const SETS = ['dashboard-data', 'rtm-data'];
let total = 0, gagal = 0;
for (const f of SETS) {
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(repo, 'js', f + '.js'), 'utf8'), ctx);
  for (const [n, it] of ctx.window.KOMP.items.entries()) {
    if (!it.r) continue; total++;
    const id = `${f}-${n}`; let src = it.r;
    if (!/export\s+default/.test(src)) {
      const names = [...src.matchAll(/(?:const|function)\s+([A-Z]\w*)/g)].map(m => m[1]);
      if (names.length) src += `\nexport default ${names[names.length - 1]};`;
    }
    const file = path.join(out, id + '.jsx'); fs.writeFileSync(file, src);
    try {
      await build({ entryPoints: [file], bundle: true, format: 'esm', platform: 'node', outfile: path.join(out, id + '.mjs'), jsx: 'automatic', logLevel: 'silent', external: ['react', 'react-dom', 'react/jsx-runtime', 'framer-motion', 'lucide-react'], nodePaths: [path.join(wd, 'node_modules')] });
      const mod = await import(pathToFileURL(path.join(out, id + '.mjs')).href);
      const { createElement } = req('react'); const { renderToString } = req('react-dom/server');
      if (!mod.default) throw new Error('tiada komponen default untuk dirender');
      const html = renderToString(createElement(mod.default));
      console.log('LULUS', id, it.n, `(${html.length} B HTML)`);
    } catch (e) { gagal++; console.log('GAGAL', id, it.n, '→', String(e.message).split('\n').slice(0, 3).join(' | ')); }
  }
}
console.log(`${total - gagal}/${total} lulus`); process.exit(gagal ? 1 : 0);
