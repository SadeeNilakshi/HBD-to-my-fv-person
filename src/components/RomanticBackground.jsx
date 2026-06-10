import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

// Birthday cake items that float up gently
const CAKE_ITEMS = ['🎂', '🎂', '🎂', '🍰', '🧁', '🎂', '🍰', '🧁'];

function FloatingCakes() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev => [
        ...prev.slice(-14),
        {
          id: Math.random(),
          left: Math.random() * 95,
          size: Math.random() * 16 + 16,
          duration: Math.random() * 8 + 10,
          swayX: (Math.random() - 0.5) * 80,
          endRotate: Math.random() * 40 - 20,
          emoji: CAKE_ITEMS[Math.floor(Math.random() * CAKE_ITEMS.length)],
        }
      ]);
    }, 1600);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {items.map(item => (
        <motion.span
          key={item.id}
          initial={{ y: '108vh', opacity: 0, rotate: 0, x: 0 }}
          animate={{
            y: '-8vh',
            opacity: [0, 0.85, 0.85, 0.4, 0],
            rotate: item.endRotate,
            x: [0, item.swayX * 0.3, item.swayX * 0.7, item.swayX, item.swayX * 0.85],
          }}
          transition={{ duration: item.duration, ease: 'linear' }}
          className="absolute select-none"
          style={{
            left: `${item.left}%`,
            fontSize: `${item.size}px`,
            filter: 'drop-shadow(0 0 6px rgba(217,4,121,0.5))',
          }}
        >
          {item.emoji}
        </motion.span>
      ))}
    </>
  );
}

const ORBS = [
  { top: '8%',  left: '4%',  size: 320, duration: 7,  delay: 0 },
  { top: '65%', left: '88%', size: 280, duration: 9,  delay: 2 },
  { top: '40%', left: '48%', size: 220, duration: 11, delay: 4 },
  { top: '85%', left: '20%', size: 260, duration: 8,  delay: 1 },
];

function GlowOrbs() {
  return (
    <>
      {ORBS.map((orb, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.04, 0.10, 0.04], scale: [1, 1.35, 1] }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full"
          style={{
            top: orb.top,
            left: orb.left,
            width: orb.size,
            height: orb.size,
            background: 'radial-gradient(circle, #d90479 0%, transparent 70%)',
            filter: 'blur(50px)',
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </>
  );
}

export default function RomanticBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <GlowOrbs />
      <FloatingCakes />
    </div>
  );
}
