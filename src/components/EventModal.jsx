import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2 } from 'lucide-react';

export default function EventModal({ event, onClose }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [registered, setRegistered] = useState(false);

  // Prevent background scroll when open in combination with Lenis (handled by CSS ideally or just blocking body)
  useEffect(() => {
    if (event) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [event]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setRegistered(true);
    setTimeout(() => {
      onClose();
      setTimeout(() => {
        setIsRegistering(false);
        setRegistered(false);
      }, 500);
    }, 2500);
  };

  if (!event) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" data-lenis-prevent>
        <motion.div 
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
        
        <motion.div 
          className="relative bg-[#0A0A0A] border border-white/10 rounded-[2rem] overflow-hidden w-full max-w-5xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] flex flex-col md:flex-row max-h-[90vh]"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 z-50 p-2.5 bg-black/40 hover:bg-white text-gray-300 hover:text-black rounded-full backdrop-blur-xl transition-all duration-300 border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Large Image Sidebar */}
          <div className="md:w-1/2 h-64 md:h-auto relative shrink-0">
            <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/20 to-transparent" />
          </div>

          {/* Smooth Content Area */}
          <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto w-full custom-scrollbar">
            {!isRegistering ? (
              <motion.div key="details" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col justify-center">
                <span className="text-theme-gold font-bold text-xs tracking-widest uppercase mb-4 block">
                  {event.college} • {event.date}
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">{event.title}</h2>
                <p className="text-gray-400 mb-8 leading-relaxed text-lg font-light">
                  {event.description}
                </p>

                <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 mb-10 backdrop-blur-md">
                  <h4 className="font-semibold text-white mb-2 uppercase tracking-wide text-xs">Prizes & Rewards</h4>
                  <p className="text-2xl text-theme-purple font-light">{event.prizes}</p>
                </div>

                <button 
                  onClick={() => setIsRegistering(true)}
                  className="w-full py-5 bg-white text-black hover:bg-gray-200 transition-colors font-bold rounded-2xl text-lg shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                >
                  Apply for Registration
                </button>
              </motion.div>
            ) : registered ? (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="h-full flex flex-col items-center justify-center text-center py-12">
                <motion.div 
                  initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}
                  className="w-24 h-24 rounded-full bg-theme-gold/20 flex items-center justify-center mb-8"
                >
                  <CheckCircle2 className="w-12 h-12 text-theme-gold" />
                </motion.div>
                <h3 className="text-4xl font-bold text-white mb-4 tracking-tight">Access Granted</h3>
                <p className="text-gray-400 text-lg font-light">Your application to {event.title} has been approved. Check your inbox.</p>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="h-full flex flex-col justify-center">
                <h3 className="text-3xl font-bold mb-8 text-white tracking-tight">Enrollment Request</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="relative group">
                    <input required type="text" id="name" className="peer w-full bg-transparent border-b border-white/20 px-0 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder-transparent" placeholder="Name" />
                    <label htmlFor="name" className="absolute left-0 top-4 text-gray-500 text-base transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-theme-gold peer-valid:-top-3 peer-valid:text-xs">
                      Full Name
                    </label>
                  </div>

                  <div className="relative group">
                    <input required type="text" id="college" className="peer w-full bg-transparent border-b border-white/20 px-0 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder-transparent" placeholder="College" />
                    <label htmlFor="college" className="absolute left-0 top-4 text-gray-500 text-base transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-theme-gold peer-valid:-top-3 peer-valid:text-xs">
                      College / University
                    </label>
                  </div>

                  <div className="relative group">
                    <input required type="email" id="email" className="peer w-full bg-transparent border-b border-white/20 px-0 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder-transparent" placeholder="Email" />
                    <label htmlFor="email" className="absolute left-0 top-4 text-gray-500 text-base transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-theme-gold peer-valid:-top-3 peer-valid:text-xs">
                      Institutional Email
                    </label>
                  </div>
                  
                  <div className="pt-8 flex gap-4">
                    <button 
                      type="button" 
                      onClick={() => setIsRegistering(false)}
                      className="px-8 py-4 rounded-2xl text-gray-400 hover:text-white transition-colors font-medium"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="flex-1 py-4 bg-theme-gold hover:bg-[#e0941a] transition-colors text-black font-bold rounded-2xl text-lg shadow-lg shadow-theme-gold/20"
                    >
                      Confirm Submit
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
