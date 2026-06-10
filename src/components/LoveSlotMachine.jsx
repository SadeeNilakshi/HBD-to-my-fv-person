import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const REASONS = [
  "Your smile lights up my entire world 🌟",
  "The way you laugh at your own jokes 😂",
  "You make silence feel comfortable 🤫",
  "Your love has no limits 💛",
  "You remember the little things I say 🧠",
  "The way you care so deeply 🥺",
  "Your voice is my favourite sound 🎶",
  "You make me feel safe from miles away 🌍",
  "Staying with me even knowing how silly I am 🐣",
  "The way you call me with lovely words 💬",
 
];

const TICK_INTERVAL = 80;   // ms between each flicker tick
const TOTAL_TICKS  = 28;    // how many ticks before landing
const SLOW_START   = 18;    // tick index where we start slowing down

export default function LoveSlotMachine() {
  const [current, setCurrent]     = useState(0);
  const [spinning, setSpinning]   = useState(false);
  const [locked, setLocked]       = useState(null);   // final locked reason index
  const [sparkle, setSparkle]     = useState(false);
  const [spunOnce, setSpunOnce]   = useState(false);

  const tickRef   = useRef(0);
  const timerRef  = useRef(null);
  const indexRef  = useRef(0);

  const spin = () => {
    if (spinning) return;
    setLocked(null);
    setSparkle(false);
    setSpinning(true);
    setSpunOnce(true);
    tickRef.current = 0;
    indexRef.current = current;

    const tick = () => {
      tickRef.current += 1;
      const t = tickRef.current;

      // Pick next random reason (avoid repeating last)
      let next;
      do { next = Math.floor(Math.random() * REASONS.length); }
      while (next === indexRef.current);
      indexRef.current = next;
      setCurrent(next);

      if (t >= TOTAL_TICKS) {
        clearTimeout(timerRef.current);
        setSpinning(false);
        setLocked(next);
        setTimeout(() => setSparkle(true), 150);
        return;
      }

      // Exponential slow-down after SLOW_START ticks
      const delay = t < SLOW_START
        ? TICK_INTERVAL
        : TICK_INTERVAL + Math.pow(t - SLOW_START, 2) * 4;

      timerRef.current = setTimeout(tick, delay);
    };

    timerRef.current = setTimeout(tick, TICK_INTERVAL);
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.8, duration: 0.9, ease: 'easeOut' }}
      className="w-full mt-10 flex flex-col items-center gap-5"
    >
      {/* Section label */}
      <p className="text-xs font-mono uppercase tracking-[0.25em] text-love-magenta/60">
        ✦ Reasons I Love You ✦
      </p>

      {/* Slot window */}
      <div className="relative w-full max-w-md rounded-2xl border border-love-magenta/30 bg-black/50 backdrop-blur-md shadow-[0_0_30px_rgba(217,4,121,0.15)] overflow-hidden px-6 py-6 min-h-[96px] flex items-center justify-center">

        {/* scan-line shimmer overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_3px,rgba(255,255,255,0.015)_3px,rgba(255,255,255,0.015)_4px)]" />

        {/* Spinning flicker */}
        {spinning && (
          <motion.p
            key={current}
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.06 }}
            className="text-center text-base sm:text-lg font-mono text-love-light/70 relative z-10"
          >
            {REASONS[current]}
          </motion.p>
        )}

        {/* Locked result */}
        {!spinning && locked !== null && (
          <AnimatePresence mode="wait">
            <motion.p
              key={`locked-${locked}`}
              initial={{ opacity: 0, scale: 0.88, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="text-center text-base sm:text-lg font-semibold text-white relative z-10"
            >
              {REASONS[locked]}
            </motion.p>
          </AnimatePresence>
        )}

        {/* Idle state before first spin */}
        {!spinning && locked === null && (
          <p className="text-center text-sm font-mono text-love-light/30 tracking-widest uppercase">
            Press spin to reveal a reason…
          </p>
        )}

        {/* Sparkle burst on lock */}
        <AnimatePresence>
          {sparkle && (
            <>
              {[...Array(8)].map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 1, x: 0, y: 0, scale: 0.6 }}
                  animate={{
                    opacity: 0,
                    x: Math.cos((i / 8) * Math.PI * 2) * 55,
                    y: Math.sin((i / 8) * Math.PI * 2) * 38,
                    scale: 1.3,
                  }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  onAnimationComplete={() => i === 7 && setSparkle(false)}
                  className="absolute text-base pointer-events-none select-none z-20"
                  style={{ left: '50%', top: '50%' }}
                >
                  {['✨','💖','🌸','⭐','💕','🌟','❤️','✦'][i]}
                </motion.span>
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Glowing left / right edges */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-black/60 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-black/60 to-transparent" />
      </div>

      {/* Spin button */}
      <motion.button
        onClick={spin}
        disabled={spinning}
        whileHover={spinning ? {} : { scale: 1.06, boxShadow: '0 0 28px rgba(217,4,121,0.65)' }}
        whileTap={spinning ? {} : { scale: 0.95 }}
        animate={spinning ? { opacity: 0.5 } : { opacity: 1 }}
        className="px-8 py-3 rounded-full bg-love-magenta text-white font-mono text-sm uppercase tracking-widest border border-white/10 shadow-[0_0_16px_rgba(217,4,121,0.35)] transition-colors disabled:cursor-not-allowed"
      >
        {spinning ? '— spinning —' : spunOnce ? '↺ Spin Again' : '♥ Spin'}
      </motion.button>

      {spunOnce && !spinning && (
        <p className="text-xs text-love-light/25 font-mono tracking-widest">
          every spin is a different truth
        </p>
      )}
    </motion.div>
  );
}
