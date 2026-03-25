import { useState, useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TimelineSection from './components/TimelineSection';
import EventGrid from './components/EventGrid';
import EventModal from './components/EventModal';
import GallerySection from './components/GallerySection';
import FAQSection from './components/FAQSection';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';
import SignInModal from './components/SignInModal';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 0.8,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="min-h-screen bg-theme-bg text-white font-sans overflow-hidden selection:bg-theme-gold/30 selection:text-white">
      {isLoading ? (
        <Loader onComplete={() => setIsLoading(false)} />
      ) : (
        <>
          <Navbar onSignInClick={() => setIsSignInOpen(true)} />
          <HeroSection />
          <TimelineSection />
          <EventGrid onEventClick={setSelectedEvent} />
          <GallerySection />
          <FAQSection />
          
          <EventModal 
            event={selectedEvent} 
            onClose={() => setSelectedEvent(null)} 
          />
          
          <SignInModal 
            isOpen={isSignInOpen}
            onClose={() => setIsSignInOpen(false)}
          />

          <Chatbot />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
