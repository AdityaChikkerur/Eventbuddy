import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqData = [
  {
    q: "How does the registration process work?",
    a: "Click 'Reserve Spot' on any event. You'll be presented with a minimal enrollment form. Once approved, you'll receive a confirmation email with your access codes and itinerary."
  },
  {
    q: "Are the events completely virtual or physical?",
    a: "We curate a mix of both. Our platform denotes whether an event is on-campus or fully remote via the interactive badge on the event grid."
  },
  {
    q: "Who can attend the premium hackathons?",
    a: "Most hackathons are open to university students matching specific criteria. Our AI engine ensures you only see events you're eligible for."
  },
  {
    q: "Can I sponsor an event through EventBuddy?",
    a: "Absolutely. We offer dedicated VC and Enterprise portals. Please reach out to our partnerships team for corporate integration."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-32 bg-theme-bg text-white relative">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 tracking-tight text-center">Frequently Asked</h2>
        
        <div className="space-y-2">
          {faqData.map((item, i) => (
            <div key={i} className="border-b border-white/10 group">
              <button 
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between py-8 text-left focus:outline-none"
              >
                <span className={`text-xl md:text-2xl font-medium transition-colors ${openIndex === i ? 'text-theme-gold' : 'text-gray-300 group-hover:text-white'}`}>
                  {item.q}
                </span>
                <div className="ml-4 shrink-0 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center transition-colors group-hover:bg-white group-hover:text-black">
                  {openIndex === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-lg text-gray-400 font-light leading-relaxed max-w-3xl">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
