import { motion } from 'framer-motion';

export function Masuk() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="rounded-2xl bg-teal-700 px-8 py-4 font-bold text-white"
    >
      Hai dunia
    </motion.div>
  );
}
export default Masuk;