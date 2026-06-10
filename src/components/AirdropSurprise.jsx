import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import ScratchCard from './ScratchCard';

export default function AirdropSurprise() {
  const [stage, setStage] = useState('descending');

  useEffect(() => {
    // Stage 1: Descent lasts 4 seconds, then we land
    const landTimer = setTimeout(() => setStage('landed'), 4000); 
    // Stage 2: Reveal message a moment after smoke starts
    const revealTimer = setTimeout(() => setStage('revealed'), 5500);

    return () => {
      clearTimeout(landTimer);
      clearTimeout(revealTimer);
    };
  }, []);

  // Sync the crate and parachute descent duration
  const descentDuration = 4;

  return (
    <div className="w-full max-w-2xl flex flex-col items-center justify-center z-10 pt-4 pb-12">
      
      {/* 1. THE FINAL SURPRISE MESSAGE */}
      <AnimatePresence>
        {stage === 'revealed' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full text-center space-y-6 bg-black/60 p-8 sm:p-12 rounded-3xl border-2 border-love-magenta shadow-[0_0_50px_rgba(217,4,121,0.4)] backdrop-blur-lg mb-8 z-30"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-love-magenta mb-2 uppercase tracking-widest drop-shadow-[0_0_15px_rgba(217,4,121,0.8)] glitch-hover">
              Winner Winner
            </h1>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 uppercase tracking-widest glitch-hover">
              Chicken Dinner! 🍗
            </h2>
            <h3 className="text-xl text-love-magenta/80 font-bold tracking-widest mb-6 uppercase font-mono glitch-hover">
              Level 25 Unlocked 🎂
            </h3>
            
            <div className="w-full h-[1px] bg-love-magenta/30 my-6"></div>

            <p className="text-xl text-love-light/90 leading-relaxed font-mono uppercase tracking-wide">
              MISSION ACCOMPLISHED.
            </p>
            <p className="text-lg text-love-light/70 leading-relaxed mt-4">
              You located the ultimate loot drop! I hope this website made you smile. I love you more than words can say, and I'm ready to be your duo partner for life. ❤️
            </p>

            {/* ── PORTFOLIO GIFT REVEAL ── */}
            <div className="w-full h-[1px] bg-love-magenta/30 my-6"></div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.9, ease: "easeOut" }}
              className="flex flex-col items-center gap-4"
            >
              {/* floating hearts row */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="text-2xl tracking-widest select-none"
              >
                ✦ ❤️ ✦
              </motion.div>

              <p className="text-base text-love-light/80 leading-relaxed max-w-md">
                I built you something just as special as you are, a whole world dedicated to{' '}
                <span className="text-love-magenta font-bold">you</span>. Everything is
                crafted with love. You deserves this baby. 🌹
              </p>

              <div className="mt-2 grid w-full max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2">

                {/* ── SCRATCH CARD A ── */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
                  className="rounded-2xl overflow-hidden"
                  style={{ minHeight: 220 }}
                >
                  <ScratchCard label="Secret Drop A">
                    <a
                      href="https://hasindu-dev-mu.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col h-full rounded-2xl border border-love-magenta/40 bg-gradient-to-br from-love-magenta/20 to-black/40 px-5 py-5 text-left backdrop-blur-md"
                      style={{ minHeight: 220 }}
                    >
                      <div className="mb-3 inline-flex items-center rounded-full border border-love-magenta/40 bg-love-magenta/20 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.2em] text-love-light/90">
                        Secret Drop A
                      </div>
                      <p className="text-lg font-bold uppercase tracking-wider text-white">Mystery Gateway</p>
                      <p className="mt-1 text-sm text-love-light/75">A hidden surprise is waiting behind this portal.</p>
                      <div className="mt-4 flex items-center gap-2 text-sm font-mono uppercase tracking-wider text-love-magenta transition-transform duration-300 group-hover:translate-x-1">
                        <span>Launch</span>
                        <span>↗</span>
                      </div>
                    </a>
                  </ScratchCard>
                </motion.div>

                {/* ── SCRATCH CARD B ── */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.95, duration: 0.6, ease: 'easeOut' }}
                  className="rounded-2xl overflow-hidden"
                  style={{ minHeight: 220 }}
                >
                  <ScratchCard label="Secret Drop B">
                    <a
                      href="https://hasindu-admin.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col h-full rounded-2xl border border-love-magenta/40 bg-gradient-to-br from-black/40 to-love-magenta/20 px-5 py-5 text-left backdrop-blur-md"
                      style={{ minHeight: 220 }}
                    >
                      <div className="mb-3 inline-flex items-center rounded-full border border-love-magenta/40 bg-love-magenta/20 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.2em] text-love-light/90">
                        Secret Drop B
                      </div>
                      <p className="text-lg font-bold uppercase tracking-wider text-white">Unknown Chamber</p>
                      <p className="mt-1 text-sm text-love-light/75">No spoilers here. Tap to reveal what is inside.</p>
                      <div className="mt-4 flex items-center gap-2 text-sm font-mono uppercase tracking-wider text-love-magenta transition-transform duration-300 group-hover:translate-x-1">
                        <span>Enter</span>
                        <span>↗</span>
                      </div>
                    </a>
                  </ScratchCard>
                </motion.div>

              </div>

              <p className="text-xs text-love-light/40 font-mono tracking-widest mt-1 uppercase">
                — Made with every piece of my heart —
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. THE AIRDROP & PARACHUTE ANIMATION AREA */}
      <div className="relative flex flex-col items-center justify-end h-[50svh] min-h-[350px] w-full mt-4">
        
        {/* 🔥 NEW UPGRADED PARACHUTE 🔥 */}
        <AnimatePresence>
          {stage === 'descending' && (
            <motion.div
              initial={{ y: -600, x: 0, opacity: 1 }}
              animate={{ y: -130, x: 0, opacity: 1 }} // Tweaked to connect ropes perfectly to the crate
              exit={{ opacity: 0, scale: 0.7, transition: { duration: 1, ease: "easeOut" } }}
              transition={{ duration: descentDuration, ease: "linear" }}
              className="absolute w-48 sm:w-64 pointer-events-none z-20"
            >
              <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_15px_15px_rgba(0,0,0,0.6)]">
                <defs>
                  {/* Gradients to give the parachute 3D volume */}
                  <linearGradient id="canopyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#6b7280" />
                    <stop offset="100%" stopColor="#374151" />
                  </linearGradient>
                  <linearGradient id="stripeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#991b1b" />
                  </linearGradient>
                </defs>
                
                {/* Dark inside/back of the parachute */}
                <ellipse cx="100" cy="80" rx="80" ry="15" fill="#111827" />

                {/* Main grey canopy */}
                <path d="M20 80 C 20 -10, 180 -10, 180 80 Z" fill="url(#canopyGrad)" />
                
                {/* Tactical red stripe across the center */}
                <path d="M40 30 C 80 15, 120 15, 160 30 L 168 45 C 120 25, 80 25, 32 45 Z" fill="url(#stripeGrad)" />

                {/* Seam lines to make it look like separate puffed panels */}
                <path d="M100 0 Q 100 40 100 85" stroke="#111827" strokeWidth="2" fill="none" opacity="0.5"/>
                <path d="M70 5 Q 80 40 65 82" stroke="#111827" strokeWidth="2" fill="none" opacity="0.5"/>
                <path d="M130 5 Q 120 40 135 82" stroke="#111827" strokeWidth="2" fill="none" opacity="0.5"/>
                <path d="M42 20 Q 55 40 35 78" stroke="#111827" strokeWidth="2" fill="none" opacity="0.5"/>
                <path d="M158 20 Q 145 40 165 78" stroke="#111827" strokeWidth="2" fill="none" opacity="0.5"/>

                {/* Scalloped (wavy) bottom edge */}
                <path d="M20 80 Q 28 88 35 78 Q 45 88 65 82 Q 80 92 100 85 Q 120 92 135 82 Q 155 88 165 78 Q 172 88 180 80 Z" fill="#374151" stroke="#111827" strokeWidth="1" />

                {/* Ropes gathering at the bottom center (x=100, y=175) to hold the crate */}
                <g stroke="#9ca3af" strokeWidth="1.5" opacity="0.8">
                  <line x1="20" y1="80" x2="85" y2="175" />
                  <line x1="35" y1="78" x2="90" y2="175" />
                  <line x1="65" y1="82" x2="95" y2="175" />
                  <line x1="100" y1="85" x2="100" y2="175" />
                  <line x1="135" y1="82" x2="105" y2="175" />
                  <line x1="165" y1="78" x2="110" y2="175" />
                  <line x1="180" y1="80" x2="115" y2="175" />
                </g>
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PUBG CRATE */}
        <motion.div
          initial={{ y: -600 }}
          animate={{ y: 0 }}
          transition={{ duration: descentDuration, ease: "linear" }}
          className="relative w-32 h-32 sm:w-40 sm:h-40 bg-[#c62828] border-4 border-black/80 rounded-lg shadow-[0_15px_40px_rgba(0,0,0,0.9)] flex items-center justify-center z-30 overflow-hidden"
        >
          {/* Blue tarp from game */}
          <div className="absolute top-0 left-0 w-full h-10 bg-[#1565c0] opacity-95 border-b-2 border-black/60 z-10"></div>
          
          <div className="absolute inset-0 flex flex-col justify-between p-2 pt-12 uppercase font-mono text-[10px] sm:text-xs text-black/60 tracking-tighter z-0">
            <div className="flex justify-between font-bold"><span>SUPPLY</span><span>DROP</span></div>
            <div className="text-center text-4xl sm:text-5xl font-extrabold text-black/40">L-25</div>
            <div className="flex justify-center font-bold tracking-tighter"><span>CLASS A</span></div>
          </div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-3 bg-black/60 rounded-b-md z-20"></div>
        </motion.div>

        {/* Tactical Red Smoke */}
        {(stage === 'landed' || stage === 'revealed') && (
          <div className="absolute bottom-10 z-10 w-full flex justify-center pointer-events-none">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.5, y: 0 }}
                animate={{ 
                  opacity: [0, 0.6, 0], 
                  scale: [1, 2, 3],
                  y: [0, -100 - (i * 20)],
                  x: [0, i % 2 === 0 ? 50 : -50]
                }}
                transition={{ 
                  duration: 3.5, 
                  repeat: Infinity, 
                  delay: i * 0.7,
                  ease: "easeOut"
                }}
                className="absolute w-28 h-28 bg-red-500/40 rounded-full blur-[20px]"
              ></motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}