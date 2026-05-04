import { motion } from 'motion/react';
import { Loader2 } from 'lucide-react';

export default function LoadingOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#020617]/80 backdrop-blur-md"
    >
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="h-24 w-24 rounded-full border-b-2 border-l-2 border-blue-500"
        />
        <div className="absolute inset-0 flex items-center justify-center">
           <Loader2 className="h-8 w-8 text-blue-400 animate-spin" />
        </div>
      </div>
      
      <div className="mt-8 space-y-2 text-center">
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-lg font-bold tracking-widest text-white uppercase"
        >
          Analyzing Tender Documents
        </motion.p>
        <p className="text-xs font-mono text-slate-500">
          Running neural extraction and verification protocols...
        </p>
      </div>

      <div className="mt-12 w-64 h-1 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-1/2 h-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)]"
        />
      </div>
    </motion.div>
  );
}
