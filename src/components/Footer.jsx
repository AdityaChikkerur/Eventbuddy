export default function Footer() {
  return (
    <footer className="py-16 pt-32 bg-theme-bg border-t border-white/5 relative z-10 text-center flex flex-col items-center">
      <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center mb-8 shadow-2xl">
        <span className="font-bold text-black text-xl">EB</span>
      </div>
      
      <p className="text-gray-400 text-lg font-light max-w-sm mb-12">
        Curating immersive collegiate experiences globally.
      </p>

      <ul className="flex gap-8 text-sm font-medium text-gray-500 tracking-wider uppercase mb-12">
        <li className="hover:text-white transition-colors cursor-pointer">Twitter</li>
        <li className="hover:text-white transition-colors cursor-pointer">Instagram</li>
        <li className="hover:text-white transition-colors cursor-pointer">LinkedIn</li>
      </ul>

      <div className="text-xs text-gray-600 tracking-widest uppercase">
        &copy; {new Date().getFullYear()} EventBuddy Inc. Cinematic Interface.
      </div>
    </footer>
  );
}
