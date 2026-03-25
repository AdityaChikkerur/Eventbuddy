import { motion } from 'framer-motion';

export default function Loader({ onComplete }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2, duration: 1, ease: "easeInOut" }}
      onAnimationComplete={onComplete}
    >
      <div className="relative flex flex-col items-center">
        {/* Glowing rings */}
        <div className="absolute w-32 h-32 border-4 border-neon-purple/20 rounded-full animate-ping" />
        <div className="w-24 h-24 border-t-4 border-l-4 border-neon-blue rounded-full absolute animate-spin" style={{ animationDuration: '3s' }} />
        <div className="w-16 h-16 border-b-4 border-r-4 border-neon-purple rounded-full absolute animate-[spin_2s_linear_reverse]" />
        
        <motion.div 
          className="mt-32 text-neon-blue font-bold tracking-widest uppercase text-xl neon-text-blue"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          Initializing EventBuddy
        </motion.div>
      </div>
    </motion.div>
  );
}
