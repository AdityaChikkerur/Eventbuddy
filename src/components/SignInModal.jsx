import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2 } from 'lucide-react';

export default function SignInModal({ isOpen, onClose }) {
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      onClose();
      setTimeout(() => setSuccess(false), 500); // reset after hidden
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4" data-lenis-prevent>
        <motion.div 
          className="absolute inset-0 bg-black/80 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
        
        <motion.div 
          className="relative bg-[#0A0A0A] border border-white/10 rounded-[2rem] w-full max-w-md shadow-2xl p-8"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white text-gray-400 hover:text-black rounded-full backdrop-blur-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {!success ? (
            <div className="flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-theme-gold/10 flex items-center justify-center mb-6">
                <span className="font-bold text-theme-gold text-xl tracking-tighter">EB</span>
              </div>
              <h3 className="text-3xl font-bold text-white tracking-tight mb-2">Welcome Back</h3>
              <p className="text-gray-400 mb-8 text-sm">Enter your details to access your dashboard.</p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative group">
                  <input required type="email" id="login-email" className="peer w-full bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-white transition-colors placeholder-transparent text-sm" placeholder="Email" />
                  <label htmlFor="login-email" className="absolute left-0 top-3 text-gray-500 text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-white peer-valid:-top-4 peer-valid:text-xs">
                    Email address
                  </label>
                </div>
                <div className="relative group">
                  <input required type="password" id="login-password" className="peer w-full bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-white transition-colors placeholder-transparent text-sm" placeholder="Password" />
                  <label htmlFor="login-password" className="absolute left-0 top-3 text-gray-500 text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-white peer-valid:-top-4 peer-valid:text-xs">
                    Password
                  </label>
                </div>
                
                <button type="submit" className="w-full py-4 mt-6 bg-white hover:bg-gray-200 text-black font-semibold rounded-xl text-sm transition-colors shadow-lg">
                  Sign In
                </button>
              </form>

              <div className="flex items-center gap-4 my-8">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-xs text-gray-500 uppercase tracking-widest">or continue with</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              <div className="space-y-3">
                <button type="button" onClick={handleSubmit} className="w-full py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium rounded-xl text-sm transition-colors flex items-center justify-center gap-3">
                  Google
                </button>
                <button type="button" onClick={handleSubmit} className="w-full py-3.5 bg-[#0A66C2]/10 hover:bg-[#0A66C2]/20 border border-[#0A66C2]/30 text-white font-medium rounded-xl text-sm transition-colors flex items-center justify-center gap-3">
                  LinkedIn
                </button>
              </div>
            </div>
          ) : (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex flex-col items-center justify-center text-center py-10">
                <motion.div 
                  initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }}
                  className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6"
                >
                  <CheckCircle2 className="w-10 h-10 text-green-400" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Authenticated</h3>
                <p className="text-gray-400 text-sm font-light">Redirecting to your dashboard...</p>
             </motion.div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
