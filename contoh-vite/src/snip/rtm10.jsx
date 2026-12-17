import { AnimatePresence, motion } from 'framer-motion';

export function Modal({ buka, tutup }) {
  return (
    <AnimatePresence>
      {buka && (
        <motion.div className="fixed inset-0 grid place-items-center bg-black/40"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="rounded-2xl bg-white px-6 py-5 text-center shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}>
            <b>Padam item?</b>
            <button onClick={tutup}>Batal</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
export default Modal;