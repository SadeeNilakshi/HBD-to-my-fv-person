import { motion } from 'framer-motion';

export default function SurpriseButton({ onClick, text }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="px-10 py-4 bg-transparent border-2 border-love-magenta text-love-magenta rounded-full font-romantic text-2xl hover:bg-love-magenta hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(217,4,121,0.2)] w-full mt-2"
    >
      {text}
    </motion.button>
  );
}