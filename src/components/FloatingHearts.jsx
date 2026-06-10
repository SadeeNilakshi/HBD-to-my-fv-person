import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // This creates a new heart every 800 milliseconds
    const interval = setInterval(() => {
      setHearts(prev => [
        ...prev.slice(-20), // Keep a maximum of 20 hearts on screen to prevent lag
        {
          id: Math.random(),
          left: Math.random() * 100, // Random horizontal position
          size: Math.random() * 15 + 10, // Random size between 10px and 25px
          duration: Math.random() * 5 + 7, // Float up slowly (7 to 12 seconds)
        }
      ]);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map(heart => (
        <motion.div
          key={heart.id}
          initial={{ y: '100vh', opacity: 0, scale: 0 }}
          animate={{ y: '-10vh', opacity: [0, 0.6, 0], scale: 1 }}
          transition={{ duration: heart.duration, ease: "linear" }}
          className="absolute text-love-magenta drop-shadow-[0_0_8px_rgba(217,4,121,0.6)]"
          style={{ left: `${heart.left}%`, fontSize: `${heart.size}px` }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}