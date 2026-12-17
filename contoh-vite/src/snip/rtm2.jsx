import { useEffect, useState } from 'react';

export default function Pengunjung() {
  const [data, setData] = useState(null);
  const [ralat, setRalat] = useState(null);

  useEffect(() => {
    const ac = new AbortController();
    fetch('/api/pengunjung', { signal: ac.signal })
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(setData)
      .catch(e => e.name !== 'AbortError' && setRalat(String(e)));
    return () => ac.abort();          // bersihkan bila komponen dibuang
  }, []);

  if (ralat) return <p className="text-red-700">Ralat: {ralat}</p>;
  if (!data) return <div className="h-16 w-64 animate-pulse rounded-xl bg-zinc-200" />;
  return <div className="rounded-xl bg-green-100 p-5 font-bold text-green-800">Pengunjung: {data.jumlah}</div>;
}