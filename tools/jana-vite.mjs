// Jana contoh-vite/src/snip/*.jsx daripada medan `r` dalam js/dashboard-data.js dan js/rtm-data.js, serta contoh-vite/src/senarai.js.
// Guna: node tools/jana-vite.mjs   (dari akar repo)
import fs from 'node:fs'; import vm from 'node:vm';
const out = 'contoh-vite/src/snip'; fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const rows = [];
for (const f of ['dashboard-data', 'rtm-data']) {
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(`js/${f}.js`, 'utf8'), ctx);
  ctx.window.KOMP.items.forEach((it, n) => {
    if (!it.r) return; const id = `${f === 'rtm-data' ? 'rtm' : 'dash'}${n}`; let src = it.r;
    if (!/export\s+default/.test(src)) { const m = [...src.matchAll(/(?:const|function)\s+([A-Z]\w*)/g)].map(x => x[1]); if (m.length) src += `\nexport default ${m[m.length - 1]};`; }
    fs.writeFileSync(`${out}/${id}.jsx`, src); rows.push([id, it.n]);
  });
}
fs.writeFileSync('contoh-vite/src/senarai.js', `// Dijana oleh tools/jana-vite.mjs — jangan sunting.\nexport const senarai = [\n${rows.map(([id, n]) => `  [${JSON.stringify(n)}, () => import('./snip/${id}.jsx')],`).join('\n')}\n];\n`);
console.log(rows.length, 'coretan dijana');
