import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const drivers = [
  { id: 1, name: 'Aiman', note: ' · Lori 3', status: 'aktif' },
  { id: 2, name: 'Sofea', note: ' · Van 1', status: 'rehat' },
  { id: 3, name: 'Daniel', note: ' · Lori 1', status: 'aktif' },
];

const Avatar = ({ name }) => (
  <span className="grid size-8 place-items-center rounded-full bg-lime-400 text-sm font-bold text-black">{name[0]}</span>
);
const StatusPill = ({ status }) => (
  <span className={`rounded-full px-2 py-0.5 text-xs ${status === 'aktif' ? 'bg-emerald-400/20 text-emerald-300' : 'bg-zinc-700 text-zinc-300'}`}>{status}</span>
);

export default function SenaraiPemandu() {
  const [filter, setFilter] = useState('');
  const shown = drivers.filter(d => !filter || d.status === filter);

  return (
    <div className="bg-zinc-950 p-6 text-white">
      <div className="mb-3 flex gap-2">
        {['', 'aktif', 'rehat'].map(s => (
          <button key={s} onClick={() => setFilter(s)} className="rounded-lg bg-white/10 px-3 py-1 text-sm">{s || 'semua'}</button>
        ))}
      </div>
      <ul>
        <AnimatePresence initial={false}>
          {shown.map(d => (
            <motion.li key={d.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex items-center gap-3 border-b border-white/10 py-2">
              <Avatar name={d.name} />
              <div className="flex-1"><b>{d.name}</b><small className="text-zinc-400">{d.note}</small></div>
              <StatusPill status={d.status} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}