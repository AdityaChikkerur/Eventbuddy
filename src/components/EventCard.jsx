import { motion } from 'framer-motion';
import { Calendar, Building, ChevronRight } from 'lucide-react';

export default function EventCard({ event, onClick }) {
  return (
    <motion.div 
      className="glass-card overflow-hidden group cursor-pointer flex flex-col h-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -8 }}
    >
      {/* Large Image Header */}
      <div className="relative h-64 overflow-hidden w-full">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
        <img 
          src={event.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800"} 
          alt={event.title} 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800";
          }}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
        />
        <div className="absolute top-4 left-4 z-20">
          <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white">
            {event.category}
          </span>
        </div>
      </div>
      
      {/* Clean Dribbble-style Content */}
      <div className="p-8 flex flex-col flex-1 relative bg-black/40">
        <h3 className="text-2xl font-semibold mb-2 text-white group-hover:text-theme-gold transition-colors duration-300">
          {event.title}
        </h3>
        
        <div className="flex flex-col gap-3 mb-8 text-sm text-gray-400 font-medium">
          <div className="flex items-center gap-3">
            <Building className="w-4 h-4 text-theme-purple" />
            <span className="text-gray-300">{event.college}</span>
          </div>
          <div className="flex items-center gap-3">
            <Calendar className="w-4 h-4 text-theme-gold" />
            <span>{event.date}</span>
          </div>
        </div>
        
        <div className="mt-auto">
          <div className="flex items-center justify-between text-xs mb-2 font-semibold">
            <span className="text-gray-400">Seats Filled</span>
            <span className="text-white">{event.seatsFilled}%</span>
          </div>
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden mb-6">
            <motion.div 
              className="h-full bg-theme-gold"
              initial={{ width: 0 }}
              whileInView={{ width: `${event.seatsFilled}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            />
          </div>

          <button 
            className="w-full py-4 rounded-xl flex items-center justify-center gap-2 bg-white/5 hover:bg-white text-white hover:text-black font-semibold transition-all duration-300 border border-white/10"
            onClick={() => onClick(event)}
          >
            Reserve Spot
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
