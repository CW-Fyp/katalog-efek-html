import { motion } from 'framer-motion';

export function BarChart({ data }) {
  const max = Math.max(...data);
  return (
    <div className="flex h-40 items-end gap-2 border-b border-white/10">
      {data.map((v, i) => (
        <motion.div key={i}
          initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
          transition={{ delay: i * 0.05, type: 'spring', stiffness: 120 }}
          style={{ height: `${(v / max) * 100}%`, originY: 1 }}
          className="flex-1 rounded-t-md bg-gradient-to-b from-lime-400 to-green-500/40" />
      ))}
    </div>
  );
}

export default function Demo() {
  return <div className="bg-zinc-950 p-6"><BarChart data={[30, 52, 41, 70, 58, 86, 64]} /></div>;
}