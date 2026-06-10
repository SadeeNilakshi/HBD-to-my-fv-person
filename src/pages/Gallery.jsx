import { motion } from 'framer-motion';
import PhotoCard from '../components/PhotoCard';
import { useNavigate } from 'react-router-dom';
import SurpriseButton from '../components/SurpriseButton';

export default function Gallery() {
  const navigate = useNavigate();
  // Update these 'src' paths once you add your photos to the 'public' folder!
  const memories = [
    { id: 1, src: "/image1.png", caption: "I wanna stay like this forever 💕" },
    { id: 2, src: "/image2.jpeg", caption: "That heart melting innocent look🥺" },
    { id: 3, src: "/image4.jpeg", caption: "Just you being handsome 🐣" },
    { id: 4, src: "/image8.jpeg", caption: "My favorite cute little baby 😘" },
  ];

  return (
    <div className="w-full max-w-6xl py-4">
      <motion.h2 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-4xl text-center text-love-magenta mb-12 font-romantic drop-shadow-[0_0_10px_rgba(217,4,121,0.3)]"
      >
       You're My Favorite Person In The World
      </motion.h2>

      {/* Photo Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
        }}
      >
        {memories.map((mem) => (
          <motion.div
            key={mem.id}
            variants={{
              hidden: { opacity: 0, y: 48, scale: 0.85, rotate: -3 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                rotate: 0,
                transition: { type: 'spring', stiffness: 220, damping: 20 },
              },
            }}
          >
            <PhotoCard src={mem.src} caption={mem.caption} />
          </motion.div>
        ))}
      </motion.div>

      {/* Video Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-3xl mx-auto bg-black/40 p-4 sm:p-6 rounded-2xl border border-love-magenta/30 shadow-2xl"
      >
        <h3 className="text-2xl text-center mb-6 text-love-light/90">Happy Birthday Mage haa patiyooo 🎬😘</h3>
        {/* Make sure bday-video.mp4 is inside your public folder */}
        <video 
          controls 
          className="w-full rounded-xl outline-none max-h-[420px] object-contain"
        >
          <source src="/bday-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </motion.div>

      <motion.div
         initial={{ opacity: 0, y: 20 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true }}
         transition={{ delay: 0.5, duration: 0.8 }}
         className="w-full max-w-xs mx-auto"
      >
        <SurpriseButton 
          onClick={() => navigate('/letter')} 
          text="Read My Wish ❤️" 
        />
      </motion.div>
    </div>
  );
}