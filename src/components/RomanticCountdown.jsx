import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RomanticCountdown({ onComplete }) {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev >= 3) {
          clearInterval(timer);
          setTimeout(() => onComplete?.(), 800);
          return prev;
        }
        return prev + 1;
      });
    }, 900);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full min-h-[60svh] flex items-center justify-center"
    >
      <div className="relative w-full max-w-xl rounded-[2rem] border border-love-magenta/40 bg-black/40 backdrop-blur-xl px-8 py-14 text-center overflow-hidden shadow-[0_0_40px_rgba(217,4,121,0.25)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(217,4,121,0.2),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(252,230,242,0.08),transparent_38%)]" />

        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 text-love-light/85 text-sm sm:text-base font-mono tracking-[0.18em] uppercase"
        >
          Ready for your surprise
        </motion.div>

        <div className="relative z-10 mt-7 mb-6 min-h-[120px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={count}
              initial={{ opacity: 0, scale: 0.35, y: 24, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.4, y: -12, rotate: 8 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-8xl sm:text-9xl font-bold text-love-magenta drop-shadow-[0_0_28px_rgba(217,4,121,0.8)]"
            >
              {count}
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="relative z-10 text-love-light/70 text-sm sm:text-base">
          Counting down to your romantic mission...
        </p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="relative z-10 mt-5 text-xl tracking-widest"
        >
          ❤️ ✦ ❤️
        </motion.div>
      </div>
    </motion.div>
  );
}
