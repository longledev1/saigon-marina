import { FiInstagram, FiFacebook } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="py-16 border-t border-white/5 px-6 md:px-12 bg-black/40">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <Link to="/" className="font-serif text-lg tracking-widest uppercase hover:text-white/60 transition-colors">
          saigon marina
        </Link>
        <div className="flex gap-6 text-sm text-[#888888]">
          <a href="#ig" className="hover:text-white transition-colors"><FiInstagram /></a>
          <a href="#fb" className="hover:text-white transition-colors"><FiFacebook /></a>
        </div>
        <div className="text-xs tracking-widest text-[#666666] uppercase font-light">
          © 2026 SAIGON MARINA. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
