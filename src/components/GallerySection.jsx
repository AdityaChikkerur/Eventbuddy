import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const galleryData = {
  events: [
    "/assets/events/WhatsApp Image 2026-03-25 at 11.58.38.jpeg",
    "/assets/events/WhatsApp Image 2026-03-25 at 12.01.51.jpeg",
    "/assets/events/WhatsApp Image 2026-03-25 at 13.57.25.jpeg",
    "/assets/events/WhatsApp Image 2026-03-25 at 13.58.22.jpeg",
  ],
  prizes: [
    "/assets/events/hackathon1.jpg",
    "/assets/events/alex-knight-2EJCSULRwC8-unsplash.jpg",
    "/assets/events/raka-rahmadani-MHhYgNGLD0c-unsplash.jpg"
  ]
};

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState('events');
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = galleryData[activeTab];

  const nextImage = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <section id="gallery" className="py-20 bg-theme-bg relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Header & Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Visual Archive</h2>
          
          <div className="flex bg-[#111111] rounded-full p-1.5 border border-white/5 shadow-inner">
            <button 
              onClick={() => { setActiveTab('events'); setCurrentIndex(0); }}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${activeTab === 'events' ? 'bg-white text-black shadow-lg scale-100' : 'text-gray-400 hover:text-white scale-95'}`}
            >
              Moments
            </button>
            <button 
              onClick={() => { setActiveTab('prizes'); setCurrentIndex(0); }}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${activeTab === 'prizes' ? 'bg-theme-gold text-black shadow-lg shadow-theme-gold/20 scale-100' : 'text-gray-400 hover:text-white scale-95'}`}
            >
              Prizes
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-[2rem] overflow-hidden group">
          <AnimatePresence mode="wait">
            <motion.img 
              key={`${activeTab}-${currentIndex}`}
              src={images[currentIndex]}
              alt="Gallery"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>

          {/* Controls */}
          <div className="absolute inset-0 flex items-center justify-between p-4 md:p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button 
              onClick={prevImage}
              className="w-14 h-14 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextImage}
              className="w-14 h-14 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex justify-center mt-8 gap-3">
          {images.map((_, i) => (
            <button 
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === currentIndex ? 'w-12 bg-theme-gold' : 'w-2 bg-white/20 hover:bg-white/50'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
