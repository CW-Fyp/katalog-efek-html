import { useState } from 'react';
import { LayoutGrid, Map as MapIcon, List } from 'lucide-react';

const items = [['Papan pemuka', LayoutGrid], ['Peta', MapIcon], ['Pesanan', List]];

export function Sidebar({ active, onSelect }) {
  return (
    <nav className="flex w-[52px] flex-col gap-1.5 rounded-2xl border border-white/10 bg-zinc-900 p-2">
      {items.map(([label, Icon]) => (
        <button key={label} onClick={() => onSelect(label)} title={label}
          className={`group relative grid h-9 place-items-center rounded-xl ${active === label ? 'bg-lime-400 text-black' : 'text-zinc-400 hover:bg-white/10 hover:text-white'}`}>
          <Icon size={18} />
          <span className="pointer-events-none absolute left-full ml-2 whitespace-nowrap rounded-lg bg-white px-2 py-1 text-xs text-black opacity-0 group-hover:opacity-100">{label}</span>
        </button>
      ))}
    </nav>
  );
}

export default function Demo() {
  const [active, setActive] = useState('Papan pemuka');
  return <div className="bg-zinc-950 p-6"><Sidebar active={active} onSelect={setActive} /></div>;
}