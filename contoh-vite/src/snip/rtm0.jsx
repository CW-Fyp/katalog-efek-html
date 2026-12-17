import { useState } from 'react';

export default function Kaunter() {
  const [kira, setKira] = useState(0);
  return (
    <div className="flex items-center gap-3">
      <button onClick={() => setKira(k => k - 1)}
        className="rounded-xl border-2 border-teal-700 px-4 py-2 font-semibold text-teal-700">−</button>
      <b className="min-w-9 text-center text-2xl">{kira}</b>
      <button onClick={() => setKira(k => k + 1)}
        className="rounded-xl bg-teal-700 px-4 py-2 font-semibold text-white">+</button>
    </div>
  );
}