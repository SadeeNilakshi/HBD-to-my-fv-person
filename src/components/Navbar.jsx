import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const getLinkClass = (path) => {
    // Added text-xs for mobile, sm:text-sm for desktop, and whitespace-nowrap
    const baseClass = "tracking-widest text-xs sm:text-sm uppercase transition-colors duration-300 whitespace-nowrap ";
    return baseClass + (location.pathname === path ? "text-love-magenta font-bold" : "text-love-light/60 hover:text-love-light");
  };

  return (
    // Single <nav> tag with optimized padding and scrollability for small screens
    <nav className="w-full p-4 sm:p-6 flex justify-center gap-4 sm:gap-12 border-b border-love-magenta/20 bg-black/10 backdrop-blur-md sticky top-0 z-50 overflow-x-auto no-scrollbar">
      <Link to="/" className={getLinkClass("/")}>Home</Link>
      <Link to="/gallery" className={getLinkClass("/gallery")}>Memories</Link>
      <Link to="/letter" className={getLinkClass("/letter")}>My Wish</Link>
      <Link to="/puzzle" className={getLinkClass("/puzzle")}>Loot Drop</Link>
    </nav>
  );
}