import { motion } from 'framer-motion';
import { useState } from 'react';

const HEARTS = ['❤️', '🌸', '✨', '💕', '🌹'];

export default function PhotoCard({ src, caption }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.88, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        scale: 1.06,
        rotateZ: 1.5,
        y: -8,
        transition: { type: 'spring', stiffness: 300, damping: 18 },
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{ transformStyle: 'preserve-3d', perspective: 800 }}
      className="relative bg-white/5 p-3 rounded-xl border border-love-magenta/20 backdrop-blur-sm shadow-lg cursor-pointer group"
    >
      {/* Animated glow border on hover */}
      <motion.div
        animate={{
          opacity: hovered ? 1 : 0,
          boxShadow: hovered
            ? '0 0 28px 6px rgba(217,4,121,0.55), inset 0 0 16px rgba(217,4,121,0.15)'
            : '0 0 0px 0px rgba(217,4,121,0)',
        }}
        transition={{ duration: 0.35 }}
        className="absolute inset-0 rounded-xl pointer-events-none z-10"
      />

      {/* Image wrapper */}
      <div className="aspect-square bg-black/40 rounded-lg overflow-hidden mb-4 relative flex items-center justify-center">
        {src ? (
          <motion.img
            src={src}
            alt={caption}
            animate={{ scale: hovered ? 1.1 : 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-love-magenta/40 text-sm">Place image in /public folder</span>
        )}

        {/* Shimmer sweep on hover */}
        <motion.div
          initial={{ x: '-100%', opacity: 0 }}
          animate={hovered ? { x: '200%', opacity: [0, 0.45, 0] } : { x: '-100%', opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] pointer-events-none z-20"
        />

        {/* Floating hearts burst on hover */}
        {hovered &&
          HEARTS.map((heart, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 0, x: 0, scale: 0.5 }}
              animate={{
                opacity: [0, 1, 0],
                y: -60 - i * 12,
                x: (i % 2 === 0 ? 1 : -1) * (10 + i * 8),
                scale: [0.5, 1.1, 0.7],
              }}
              transition={{ duration: 1.1, delay: i * 0.1, ease: 'easeOut' }}
              className="absolute bottom-2 text-lg pointer-events-none z-30 select-none"
              style={{ left: `${20 + i * 14}%` }}
            >
              {heart}
            </motion.span>
          ))}
      </div>

      {/* Caption slides up slightly on hover */}
      <motion.p
        animate={{ y: hovered ? -3 : 0, color: hovered ? 'rgb(255,255,255)' : 'rgba(255,255,255,0.9)' }}
        transition={{ duration: 0.3 }}
        className="text-center text-sm font-light tracking-wide pb-2 relative z-20"
      >
        {caption}
      </motion.p>
    </motion.div>
  );
}