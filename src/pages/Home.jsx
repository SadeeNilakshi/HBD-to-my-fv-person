import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="text-center max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <h1 className="text-5xl sm:text-7xl font-romantic text-love-magenta mb-8 drop-shadow-[0_0_20px_rgba(217,4,121,0.5)]">
          Happy Birthday, Mage Pana !
        </h1>
        <p className="text-xl sm:text-2xl mb-12 text-love-light/80 leading-relaxed font-light">
          Every moment with you is a gift. I built this little corner of the internet just for you, to celebrate the day my fav person was born and the beautiful life we share.
        </p>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/gallery')}
          className="px-10 py-4 bg-transparent border-2 border-love-magenta text-love-magenta rounded-full font-romantic text-2xl hover:bg-love-magenta hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(217,4,121,0.2)]"
        >
          Ready Up 
        </motion.button>
      </motion.div>
    </div>
  );
}