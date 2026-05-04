import { motion } from 'motion/react';
import { Activity, Shield, Cpu, Moon, Sun } from 'lucide-react';
import { cn } from '../lib/utils';
import { useState } from 'react';

export default function Header() {
  const [isDark, setIsDark] = useState(true);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#020617]/80 backdrop-blur-xl shrink-0">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl font-black tracking-tighter text-white"
            >
              TENDER<span className="text-blue-500">AI</span>
            </motion.h1>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">Audit Command Center</span>
              <span className="h-1 w-1 rounded-full bg-slate-700" />
              <span className="text-[10px] font-mono text-blue-500/60 font-bold">V.2.4.0</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4 pl-6 border-l border-white/5 font-mono">
            <div className="flex flex-col">
              <span className="text-[8px] text-slate-600 uppercase font-black">Neural Load</span>
              <div className="flex items-center gap-1">
                <div className="h-1 w-8 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: ['10%', '40%', '20%'] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="h-full bg-blue-500"
                  />
                </div>
                <span className="text-[9px] text-blue-400 font-black">NORMAL</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-[8px] text-slate-600 uppercase font-black">Integrity</span>
              <span className="text-[9px] text-emerald-500 font-black tracking-widest">ENCRYPTED</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsDark(!isDark)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/5 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white transition-all"
          >
            {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          
          <div className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5 text-[10px] font-black text-emerald-400 tracking-widest">
            <motion.div 
              animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]"
            />
            LIVE_LINK
          </div>
          <div className="h-8 w-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <Shield className="h-4 w-4" />
          </div>
        </div>
      </div>
    </header>
  );
}
