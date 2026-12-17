import { useState } from 'react';

export default function Tema() {
  const [gelap, setGelap] = useState(false);
  return (
    <div className={gelap ? 'dark' : ''}>
      <div className="max-w-xs rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 transition dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50">
        <b>Kad</b>
        <p className="mb-2.5 text-zinc-500 dark:text-zinc-400">Teks bertukar mengikut tema.</p>
        <button onClick={() => setGelap(!gelap)} className="rounded-xl bg-teal-700 px-4 py-2 font-semibold text-white">Tukar tema</button>
      </div>
    </div>
  );
}