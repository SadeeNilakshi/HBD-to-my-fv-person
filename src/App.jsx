import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import Puzzle from './pages/Puzzle'
import Letter from './pages/Letter'
import FloatingHearts from './components/FloatingHearts'
import RomanticBackground from './components/RomanticBackground'
import MusicPlayer from './components/MusicPlayer'
import RomanticCountdown from './components/RomanticCountdown'

function App() {
  const location = useLocation();
  const [isHomeUnlocked, setIsHomeUnlocked] = useState(true);

  useEffect(() => {
    const seenCountdown = sessionStorage.getItem('home-countdown-seen') === 'true';
    if (location.pathname === '/' && !seenCountdown) {
      setIsHomeUnlocked(false);
    }
  }, [location.pathname]);

  const handleCountdownDone = () => {
    sessionStorage.setItem('home-countdown-seen', 'true');
    setIsHomeUnlocked(true);
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-love-magenta selection:text-white relative bg-love-dark text-love-light font-sans overflow-x-hidden antialiased">

      {/* Layered background animations */}
      <RomanticBackground />
      <FloatingHearts />

      {/* Persistent background music */}
      <MusicPlayer />
      
      <Navbar />
      
      {/* Added z-10 so the pages stay above the floating hearts */}
      <main className="flex-grow flex justify-center items-center p-6 sm:p-12 z-10">
        <Routes>
          <Route
            path="/"
            element={
              isHomeUnlocked ? (
                <Home />
              ) : (
                <RomanticCountdown onComplete={handleCountdownDone} />
              )
            }
          />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/letter" element={<Letter />} />
          <Route path="/puzzle" element={<Puzzle />} />
        </Routes>
      </main>
    </div>
  )
}

export default App