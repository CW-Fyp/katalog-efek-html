import { createRoot } from 'react-dom/client';
import { Suspense, lazy, useState } from 'react';
import { senarai } from './senarai.js';
import './index.css';
const kad = senarai.map(([nama, muat]) => [nama, lazy(muat)]);
function App() {
  const [i, setI] = useState(0); const [, C] = kad[i];
  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="mb-1 text-xl font-bold">Pratonton React hidup ({kad.length} coretan)</h1>
      <p className="mb-4 text-sm text-zinc-400">Kod sama seperti tab "React + Tailwind" dalam Katalog.</p>
      <div className="mb-4 flex flex-wrap gap-2">
        {kad.map(([n], k) => <button key={n} onClick={() => setI(k)} className={`rounded-lg px-3 py-1 text-sm ${k === i ? 'bg-lime-400 text-black' : 'bg-white/10'}`}>{n}</button>)}
      </div>
      <div className="rounded-2xl border border-white/10 bg-zinc-900 p-4"><Suspense fallback="Memuat…"><C key={i} /></Suspense></div>
    </div>
  );
}
createRoot(document.getElementById('root')).render(<App />);
