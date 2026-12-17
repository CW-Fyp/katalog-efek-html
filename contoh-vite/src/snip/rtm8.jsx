import { motion } from 'framer-motion';

export default function Butang() {
  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      className="rounded-xl bg-teal-700 px-7 py-3.5 font-semibold text-white"
    >
      Tekan saya
    </motion.button>
  );
}