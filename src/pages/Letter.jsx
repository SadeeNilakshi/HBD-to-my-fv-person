import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- Add this import
import SurpriseButton from "../components/SurpriseButton";
import LoveSlotMachine from "../components/LoveSlotMachine";
import OpenEnvelope from "../components/OpenEnvelope";

export default function Letter() {
  const navigate = useNavigate();
  const [isOpened, setIsOpened] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto py-10 z-10 relative">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <OpenEnvelope key="envelope" onDone={() => setIsOpened(true)} />
        ) : (
          <motion.div
            key="letter-content"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full flex flex-col items-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="bg-black/40 p-10 sm:p-16 rounded-[2rem] border border-love-magenta/30 shadow-[0_0_40px_rgba(217,4,121,0.15)] backdrop-blur-xl relative overflow-hidden"
            >
              {/* A subtle glowing orb behind the text */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-love-magenta/20 rounded-full blur-[80px] pointer-events-none"></div>

              <h2 className="text-4xl text-love-magenta mb-8 font-romantic text-center relative z-10">
                My Special Wish
              </h2>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1.5 }}
                className="space-y-6 text-lg sm:text-xl text-love-light/90 leading-relaxed font-light relative z-10"
              >
                <p>To my favorite person,</p>
                <p>Happy Level-Up Day, mage chooti manika ❤️</p>
                <p>
                  It's amazing how someone I've never held hands with can hold such a
                  special place in my heart. In just three months, you've shown me a
                  kind of love that feels safe, genuine, and rare. You care about my
                  happiness, listen to my worries, celebrate my little victories, and
                  make ordinary days feel brighter just by being in them. Sometimes I
                  think about how strange and beautiful it is that distance brought us
                  together. We haven't met, we haven't hugged, and we haven't shared a
                  moment side by side yet, but somehow you've still become one of the
                  most important people in my life mage sosa mala 🥺🌎. On your birthday, I want you to
                  know how deeply appreciated you are. Thank you for your patience,
                  your kindness, your constant support, and for loving me in a way
                  that makes me feel valued every single day. I don't know what the
                  future has planned for us, but I know that meeting you has been one
                  of the most beautiful surprises of my life.
                  <br /> Today, I wish you
                  endless happiness, good health, success in everything you dream of,
                  and all the love your heart deserves saththlan 😘. Happy Birthday to the man who
                  makes my heart smile from miles away. ❤️🎂 I love you more than
                  words can explain sudu manika. Hemadama sathutin parissamin inna mage manik katee 🥰.
                </p>
                <p className="pt-6 font-bold text-love-magenta text-right italic">
                  With all my love,
                  <br />Mukuli
                </p>
              </motion.div>
            </motion.div>

            <LoveSlotMachine />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="w-full max-w-xs mx-auto mt-8 sm:mt-12"
            >
              <SurpriseButton
                onClick={() => navigate("/puzzle")}
                text="Loot Drop 🎁"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
