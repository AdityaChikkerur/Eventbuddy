import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const FRAME_COUNT = 189;

const currentFrame = (index) => (
  `/frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`
);

export default function HeroSection() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    // Preload images for smooth playback loop
    const images = [];
    for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        images.push(img);
    }

    let frameIndex = 0;
    let animationFrameId;

    const render = () => {
      if (images[frameIndex] && images[frameIndex].complete) {
        const img = images[frameIndex];
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio  = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;  

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, 0, 0, img.width, img.height,
                          centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
      }
      
      frameIndex = (frameIndex + 1) % FRAME_COUNT;
      // Play at ~24-30 fps roughly, or just max speed requestAnimationFrame is 60fps which covers fast scrubbing visual properly
      animationFrameId = requestAnimationFrame(() => {
          setTimeout(render, 30);
      });
    };

    const handleResize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    handleResize();
    window.addEventListener('resize', handleResize);
    
    images[0].onload = render; 
    
    // In case cache is fast and onload missed
    if (images[0].complete) render();

    return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleScroll = () => {
    document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-theme-bg flex items-center justify-center">
      
      {/* Auto-playing Canvas looping the frame sequence continuously */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.8 }}
      />

      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#050505] pointer-events-none" />

      {/* Content load animated over the looping canvas frame sequence */}
      <motion.div 
        className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center mt-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight text-white drop-shadow-xl leading-tight">
          Discover Events <br/> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-theme-gold to-white">
            Beyond Limits
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl font-light tracking-wide drop-shadow-md">
          Explore college fests, hackathons, and cultural experiences around you.
        </p>
        
        <button 
          onClick={handleScroll}
          className="px-10 py-4 rounded-full bg-theme-gold text-black font-semibold text-lg hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(245,166,35,0.3)] hover:shadow-[0_0_35px_rgba(245,166,35,0.6)]"
        >
          Explore Events
        </button>
      </motion.div>
    </section>
  );
}
