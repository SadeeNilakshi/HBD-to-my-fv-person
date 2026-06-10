import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import SurpriseButton from '../components/SurpriseButton';
import AirdropSurprise from '../components/AirdropSurprise'; // <-- Add this import!

export default function Puzzle() {
  const [answer, setAnswer] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);

  const checkAnswer = () => {
    // ⬇️ CHANGE "paris" TO YOUR ACTUAL SECRET ANSWER HERE ⬇️
    const secretAnswer = "00:15"; 
    
    if (answer.toLowerCase().trim() === secretAnswer) {
      setUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2500); // Hide error after 2.5 seconds
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-lg mx-auto text-center z-10 relative">
      
      {/* We only want confetti *after* the crate lands. We'll disable it here and
         let the Airdrop component handle the final visual impact.
      */}
      {/* Confetti removed from here */}
      
      {!unlocked ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-black/30 p-8 sm:p-10 rounded-3xl border border-love-magenta/20 backdrop-blur-md w-full shadow-[0_0_30px_rgba(0,0,0,0.5)] z-20 relative"
        >
          <h2 className="text-3xl text-love-magenta mb-3 font-bold uppercase tracking-wider glitch-hover">The Final Challenge</h2>
          <p className="text-love-light/60 mb-8 text-sm font-mono">Decrypt the coordinates to unlock the final zone...</p>
          
          <div className="mb-8 text-left">
            <label className="block text-xl mb-4 text-love-light">What is the time I said YES to you ?</label>
            <input 
              type="text" 
              placeholder="Enter drop zone..."
              className={`w-full bg-black/50 border ${error ? 'border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]' : 'border-love-magenta/40'} text-love-light px-5 py-4 rounded-xl focus:outline-none focus:border-love-magenta transition-all font-mono`}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
            />
            <p className="text-love-light/35 text-xs font-mono mt-2 tracking-widest">
              ⏱ Enter time in <span className="text-love-magenta/60">HH:MM</span> format &nbsp;·&nbsp; e.g. 09:45
            </p>
            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-sm mt-3 font-mono">
                Mission failed. Recalculate and try again! 💔
              </motion.p>
            )}
          </div>

          <SurpriseButton onClick={checkAnswer} text="Deploy to Final Zone" />
        </motion.div>
      ) : (
        /* ⬇️ THIS IS THE NEW PART: Call the Airdrop Component! ⬇️ */
        <AirdropSurprise />
      )}
    </div>
  );
}