import { motion } from 'framer-motion';
import { useEffect } from 'react';

export default function OpenEnvelope({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(() => onDone?.(), 2600);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, transition: { duration: 0.45 } }}
      className="w-full max-w-xl mx-auto"
    >
      <div className="relative rounded-[2rem] border border-love-magenta/40 bg-black/45 backdrop-blur-xl p-8 sm:p-10 shadow-[0_0_40px_rgba(217,4,121,0.2)] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(217,4,121,0.15),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.07),transparent_35%)]" />

        <div className="relative z-10 flex flex-col items-center gap-6">
          <p className="text-love-magenta/80 font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-center">
            Unsealing your wish...
          </p>

          <div className="relative w-[280px] sm:w-[360px] h-[190px] sm:h-[240px]">
            <motion.div
              initial={{ y: 36, opacity: 0.3 }}
              animate={{ y: -18, opacity: 1 }}
              transition={{ delay: 0.65, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 -translate-x-1/2 bottom-8 w-[72%] h-[58%] rounded-xl border border-love-magenta/30 bg-gradient-to-b from-[#2a0a1d] to-[#170510] shadow-[0_0_25px_rgba(217,4,121,0.25)]"
            >
              <div className="h-full w-full flex items-center justify-center px-5">
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0, 1] }}
                  transition={{ delay: 1.2, duration: 0.45 }}
                  className="text-center text-love-light/80 text-xs sm:text-sm font-mono tracking-wider"
                >
                  My Special Wish
                </motion.p>
              </div>
            </motion.div>

            <svg viewBox="0 0 360 240" className="absolute inset-0 w-full h-full" aria-hidden>
              <defs>
                <linearGradient id="envBody" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#5a1737" />
                  <stop offset="100%" stopColor="#2c0b1b" />
                </linearGradient>
                <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7b214b" />
                  <stop offset="100%" stopColor="#3b0f25" />
                </linearGradient>
              </defs>

              <rect x="38" y="78" width="284" height="130" rx="18" fill="url(#envBody)" stroke="rgba(255,255,255,0.18)" />

              <path d="M38 78 L180 162 L322 78" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />

              <motion.g
                initial={{ rotateX: 0 }}
                animate={{ rotateX: -178 }}
                transition={{ delay: 0.45, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '180px 78px', transformBox: 'fill-box' }}
              >
                <path d="M38 78 L180 16 L322 78 Z" fill="url(#envFlap)" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
              </motion.g>
            </svg>

            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.12, 1], opacity: [0, 1, 0.95] }}
              transition={{ delay: 1.4, duration: 0.55 }}
              className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 text-xl"
            >
              💌
            </motion.div>
          </div>

          <p className="text-love-light/45 text-xs font-mono tracking-wider uppercase text-center">
            opening in a moment...
          </p>
        </div>
      </div>
    </motion.div>
  );
}
