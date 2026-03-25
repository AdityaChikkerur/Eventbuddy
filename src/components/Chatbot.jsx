import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';

const quickOptions = ['Looking for events?', 'Show hackathons', 'Cultural events'];
const botResponses = {
  'looking for events': "We have a variety of awesome events! Click the Discover link in the navbar to see the Featured Experiences.",
  'show hackathons': "We have the Quantum AI Hackathon and Robotics Showdown coming up. Check them out in the featured section!",
  'cultural events': "Sambhrama and EDC Bucketlist Live are the hottest local tickets right now.",
  'default': "I'm EventBuddy AI! I can help you find hackathons, cultural events, and more."
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', content: 'Hi! Looking for events?' },
    { role: 'bot', content: 'Tell me your interest!' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleSend = (text) => {
    const userText = typeof text === 'string' ? text : input;
    if (!userText.trim()) return;

    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const lowerInput = userText.toLowerCase();
      let reply = botResponses['default'];
      
      for (const [key, val] of Object.entries(botResponses)) {
        if (key !== 'default' && lowerInput.includes(key.replace('?', ''))) {
          reply = val;
          break;
        }
      }

      setMessages(prev => [...prev, { role: 'bot', content: reply }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-28 right-6 w-80 md:w-96 h-[500px] bg-[#0A0A0A] border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col z-50 overflow-hidden"
            data-lenis-prevent
          >
            {/* Header */}
            <div className="bg-white/5 p-5 border-b border-white/5 flex justify-between items-center backdrop-blur-3xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-theme-gold/10 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-theme-gold" />
                </div>
                <div>
                  <span className="font-semibold text-white tracking-wide block leading-none">EventBuddy AI</span>
                  <span className="text-[10px] text-theme-gold uppercase tracking-widest mt-1 block">Online</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4 custom-scrollbar">
              {messages.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-theme-gold text-black rounded-br-sm font-medium' 
                        : 'bg-white/5 text-gray-200 rounded-bl-sm border border-white/5'
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-white/5 text-gray-400 p-4 rounded-2xl rounded-bl-sm border border-white/5 flex gap-1 items-center">
                    <motion.div className="w-1.5 h-1.5 bg-gray-500 rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                    <motion.div className="w-1.5 h-1.5 bg-gray-500 rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                    <motion.div className="w-1.5 h-1.5 bg-gray-500 rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Options */}
            {!isTyping && messages[messages.length - 1]?.role !== 'user' && (
              <div className="px-4 pb-2 flex gap-2 overflow-x-auto no-scrollbar whitespace-nowrap">
                {quickOptions.map((opt, i) => (
                  <button 
                    key={i} onClick={() => handleSend(opt)}
                    className="px-4 py-2 rounded-full border border-theme-gold/30 text-theme-gold text-xs font-medium hover:bg-theme-gold hover:text-black transition-colors shrink-0"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="p-4 bg-black/40">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Message AI Assistant..."
                  className="w-full bg-white/5 border border-white/10 rounded-full pl-5 pr-12 py-3.5 text-sm text-white focus:outline-none focus:border-white/30 transition-colors placeholder:text-gray-600"
                />
                <button 
                  type="submit"
                  disabled={!input.trim()}
                  className="absolute right-2 p-2 rounded-full bg-white text-black disabled:opacity-50 disabled:bg-white/10 disabled:text-gray-500 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-theme-gold text-black shadow-[0_10px_30px_rgba(245,166,35,0.4)] flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-50 group"
      >
        <MessageSquare className={`w-7 h-7 transition-all duration-300 ${isOpen ? 'scale-0 opacity-0 absolute' : 'scale-100 opacity-100'}`} />
        <X className={`w-7 h-7 transition-all duration-300 ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 absolute'}`} />
      </motion.button>
    </>
  );
}
