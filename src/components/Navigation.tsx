import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Twitter, Send, Zap, ExternalLink } from 'lucide-react';
import { useState } from 'react';

import { AppStep } from '../types';

interface NavbarProps {
  onNavigate: (page: AppStep) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-8 py-4 flex items-center justify-between bg-bg/80 backdrop-blur-xl border-b border-white/5">
      {/* Left: Menu */}
      <div className="flex-1 flex items-center">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-white/5 rounded-lg transition-colors text-brand"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Center: Logo */}
      <div 
        className="flex items-center gap-2 cursor-pointer group"
        onClick={() => onNavigate('home')}
      >
        <div className="w-8 h-8 bg-brand rounded flex items-center justify-center font-bold text-lg italic text-white shadow-[0_0_10px_rgba(59,130,246,0.5)] group-hover:scale-105 transition-transform">
          R
        </div>
        <span className="font-bold text-lg md:text-xl tracking-tight uppercase text-white whitespace-nowrap">
          RealFix <span className="text-brand">Hub</span>
        </span>
      </div>

      {/* Right: Analytics Button */}
      <div className="flex-1 flex justify-end">
        <a 
          href="https://analytics.vgdh.io/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn-analytics whitespace-nowrap flex items-center gap-2"
        >
          <span>Analytics</span>
          <ExternalLink size={12} />
        </a>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="absolute top-full left-0 w-64 bg-bg/95 backdrop-blur-2xl border-r border-white/5 h-screen p-8 flex flex-col gap-8 shadow-2xl"
          >
            <div className="flex items-center gap-2 text-brand font-bold text-xs uppercase tracking-widest mb-4">
              <Zap size={16} /> Verse Hub
            </div>
            <button
              onClick={() => { onNavigate('home'); setIsOpen(false); }}
              className="text-left text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
            >
              Problem Explorer
            </button>
            <button
              className="text-left text-xs font-bold uppercase tracking-widest text-slate-600 cursor-not-allowed"
            >
              DAO Governance (Soon)
            </button>
            <button
              className="text-left text-xs font-bold uppercase tracking-widest text-slate-600 cursor-not-allowed"
            >
              Impact Staking (Soon)
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/5 py-12 bg-bg px-8 text-center">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-8">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold text-slate-600">Telegram</span>
            <a href="https://t.me/Getverse" target="_blank" rel="noreferrer" className="text-brand text-[10px] font-medium hover:underline">
              @Getverse
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold text-slate-600">X (Twitter)</span>
            <a href="https://x.com/VerseEcosystem" target="_blank" rel="noreferrer" className="text-brand text-[10px] font-medium hover:underline">
              @VerseEcosystem
            </a>
          </div>
        </div>
        <p className="text-slate-500 text-[11px] font-medium max-w-lg mx-auto leading-relaxed">
          Built for the Verse Ecosystem — turning real problems into real solutions. Explore, understand, and solve with Web3 precision.
        </p>
        <div className="mt-8 pt-8 border-t border-white/5 text-[10px] uppercase font-bold text-slate-700 tracking-[0.3em]">
          © 2024 REALFIX HUB • AUTHENTIC IMPACT
        </div>
      </div>
    </footer>
  );
}
