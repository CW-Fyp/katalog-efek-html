import { useState } from 'react';

export default function Tugasan() {
  const [tugas, setTugas] = useState([{ id: 1, t: 'Belajar React' }]);
  const [teks, setTeks] = useState('');

  function tambah(e) {
    e.preventDefault();
    if (!teks.trim()) return;
    setTugas([...tugas, { id: Date.now(), t: teks }]);   // array baharu
    setTeks('');
  }

  return (
    <div className="w-full max-w-xs">
      <form onSubmit={tambah} className="flex gap-2">
        <input value={teks} onChange={e => setTeks(e.target.value)}
          className="flex-1 rounded-xl border-2 border-zinc-200 px-3 py-2" placeholder="Tugas baharu" />
        <button className="rounded-xl bg-teal-700 px-4 font-semibold text-white">Tambah</button>
      </form>
      <ul className="mt-3 grid gap-1.5">
        {tugas.map(x => (
          <li key={x.id} className="flex justify-between rounded-xl bg-zinc-100 px-3 py-2">
            {x.t}
            <button onClick={() => setTugas(tugas.filter(y => y.id !== x.id))} className="text-red-700">x</button>
          </li>
        ))}
      </ul>
    </div>
  );
}