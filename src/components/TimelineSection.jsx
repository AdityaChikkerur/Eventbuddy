import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const timelineSteps = [
  { id: 1, title: 'Discover', desc: 'Find futuristic events that match your vibe.' },
  { id: 2, title: 'Register', desc: 'Secure your spot seamlessly with our portal.' },
  { id: 3, title: 'Attend', desc: 'Show up, collaborate, and build the future.' },
  { id: 4, title: 'Win', desc: 'Claim rewards, certificates, and galactic fame.' },
];

export default function TimelineSection() {
  const containerRef = useRef(null);
  const { scrollYProgress, scrollY } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const [isScrollingDown, setIsScrollingDown] = useState(true);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && !isScrollingDown) setIsScrollingDown(true);
    else if (latest < previous && isScrollingDown) setIsScrollingDown(false);
  });

  // Map scroll progress to line/ship height
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const shipPosition = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="timeline" ref={containerRef} className="py-24 bg-[#030303] relative min-h-[120vh]">
      <div className="max-w-4xl mx-auto px-6 relative z-10 h-full">
        <h2 className="text-4xl md:text-5xl font-bold mb-24 text-center text-white tracking-tight">
          The Journey
        </h2>
        
        <div className="relative h-full flex flex-col justify-between" style={{ minHeight: '800px' }}>
          
          <div className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-1 bg-white/5 -translate-x-1/2" />
          
          <motion.div 
            className="absolute left-[30px] md:left-1/2 top-0 w-1 bg-theme-gold -translate-x-1/2 shadow-[0_0_15px_#F5A623] origin-top"
            style={{ height: lineHeight }}
          />

          {/* Interactive Arrow Marker */}
          <motion.div 
            className="absolute left-[30px] md:left-1/2 w-14 h-14 -translate-y-1/2 -translate-x-1/2 z-20"
            style={{ top: shipPosition }}
          >
            <motion.div 
              className="w-full h-full bg-[#111] rounded-full flex items-center justify-center border border-theme-gold shadow-[0_0_15px_#F5A623]"
              animate={{ rotate: isScrollingDown ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <svg className="w-6 h-6 text-theme-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {/* Arrow pointing up by default so 180 points down */}
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </motion.div>
            <motion.div 
              className={`absolute left-1/2 -translate-x-1/2 w-2 h-6 bg-gradient-to-t from-transparent to-theme-gold rounded-full blur-[2px] animate-pulse transition-all duration-300 ${isScrollingDown ? '-top-6 rotate-180' : '-bottom-6'}`} 
            />
          </motion.div>

          {/* Steps */}
          {timelineSteps.map((step, idx) => {
            // Determine if the ship has passed this step for glowing effects
            const stepThreshold = idx / (timelineSteps.length - 1);
            
            // Re-render purely css glows using framer motion value maps if needed, 
            // but for simplicity, we map progress to opacity of glow
            const stepGlow = useTransform(scrollYProgress, [stepThreshold - 0.1, stepThreshold], [0.2, 1]);

            return (
              <div 
                key={step.id} 
                className={`relative flex flex-col md:flex-row items-center w-full my-12 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Content Side */}
                <div className={`w-full md:w-1/2 pl-[80px] md:pl-0 ${idx % 2 === 0 ? 'md:text-left md:pl-16' : 'md:text-right md:pr-16'}`}>
                  <motion.div 
                    style={{ opacity: stepGlow }}
                    className="glass-panel p-8 rounded-3xl"
                  >
                    <span className="text-theme-gold font-bold mb-2 block">Phase 0{step.id}</span>
                    <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-gray-400 font-light">{step.desc}</p>
                  </motion.div>
                </div>

                {/* Node marker behind spaceship */}
                <div className="absolute left-[30px] md:left-1/2 md:relative -translate-x-1/2 md:-translate-x-0 w-4 h-4 rounded-full bg-white/20 border border-white/40 z-10" />

                {/* Spacer */}
                <div className="hidden md:block w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
