import { useState, useEffect } from 'react';

export default function Navbar({ onSignInClick }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-4 bg-black/60 backdrop-blur-2xl border-b border-white/5 shadow-lg' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
        <div onClick={scrollToTop} className="flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 rounded-lg bg-theme-gold flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(245,166,35,0.3)]">
            <span className="font-bold text-black text-sm">EB</span>
          </div>
          <span className="font-semibold text-xl tracking-tight text-white group-hover:text-theme-gold transition-colors">
            EventBuddy
          </span>
        </div>
        
        <ul className="hidden md:flex gap-10 text-sm font-medium tracking-wider text-gray-300">
          <li onClick={() => scrollToSection('discover')} className="hover:text-theme-gold hover:drop-shadow-[0_0_12px_rgba(245,166,35,0.8)] transition-all duration-300 cursor-pointer">Discover</li>
          <li onClick={() => scrollToSection('timeline')} className="hover:text-theme-gold hover:drop-shadow-[0_0_12px_rgba(245,166,35,0.8)] transition-all duration-300 cursor-pointer">Timeline</li>
          <li onClick={() => scrollToSection('gallery')} className="hover:text-theme-gold hover:drop-shadow-[0_0_12px_rgba(245,166,35,0.8)] transition-all duration-300 cursor-pointer">Gallery</li>
        </ul>

        <button 
          onClick={onSignInClick}
          className="hidden md:block px-6 py-2 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all font-medium text-sm"
        >
          Sign In
        </button>
      </div>
    </nav>
  );
}
