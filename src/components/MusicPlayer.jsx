import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [started, setStarted] = useState(false);

  // Hide the hint bubble after 5 seconds
  useEffect(() => {
    const t = setTimeout(() => setShowHint(false), 5000);
    return () => clearTimeout(t);
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!started) {
      audio.volume = 0.35;
      audio.play().catch(() => {});
      setStarted(true);
      setPlaying(true);
      setShowHint(false);
      return;
    }

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().catch(() => {});
      setPlaying(true);
    }
  };

  return (
    <>
      {/* Hidden audio element — place your MP3 at public/music/background.mp3 */}
      <audio ref={audioRef} src="/music/background.mp3" loop preload="auto" />

      {/* Floating music button — bottom-left corner */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-2">

        {/* Hint bubble */}
        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.5 }}
              className="bg-black/70 backdrop-blur-md border border-love-magenta/50 text-love-light text-xs font-mono px-4 py-2 rounded-2xl shadow-lg max-w-[180px] leading-relaxed"
            >
              🎵 Play the soundtrack✨
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle button */}
        <motion.button
          onClick={toggle}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.92 }}
          aria-label={playing ? 'Pause music' : 'Play music'}
          className="relative w-14 h-14 rounded-full bg-black/60 backdrop-blur-md border-2 border-love-magenta/70 flex items-center justify-center shadow-[0_0_20px_rgba(217,4,121,0.4)] focus:outline-none"
        >
          {/* Pulsing ring when playing */}
          {playing && (
            <>
              <motion.span
                animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full border-2 border-love-magenta/50"
              />
              <motion.span
                animate={{ scale: [1, 1.9, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.4 }}
                className="absolute inset-0 rounded-full border border-love-magenta/30"
              />
            </>
          )}

          {/* Icon */}
          <span className="text-2xl select-none leading-none">
            {playing ? '🎵' : '🔇'}
          </span>
        </motion.button>
      </div>
    </>
  );
}
