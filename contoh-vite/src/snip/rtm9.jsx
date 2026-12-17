import { motion } from 'framer-motion';

const kotak = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } };

export default function Langkah() {
  return (
    <motion.ul variants={kotak} initial="hidden" animate="show" className="grid w-60 gap-1.5">
      {['Reka', 'Bina', 'Uji', 'Lancar'].map(s => (
        <motion.li key={s} variants={item} className="rounded-xl bg-teal-100 px-3.5 py-2.5 font-semibold text-teal-800">{s}</motion.li>
      ))}
    </motion.ul>
  );
}