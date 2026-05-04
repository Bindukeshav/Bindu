import { motion, AnimatePresence } from 'motion/react';
import { Target, FileSearch, Terminal, Database } from 'lucide-react';
import { ExtractedValue } from '../types';
import { cn } from '../lib/utils';

interface ExtractionPanelProps {
  extractions: ExtractedValue[];
  isExtracting: boolean;
}

export default function ExtractionPanel({ extractions, isExtracting }: ExtractionPanelProps) {
  return (
    <section className="flex flex-col h-full space-y-6">
      <div className="flex flex-col">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-500">AI Reading Room</h2>
        <span className="text-[10px] text-slate-600">Watch the AI find key details in your documents.</span>
      </div>

      <div className="flex-1 glass-card overflow-hidden flex flex-col min-h-[400px]">
        <div className="border-b border-white/5 bg-white/[0.02] p-3 flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-blue-400" />
              <span className="text-[11px] font-mono font-bold text-slate-300">Evidence Found</span>
            </div>
            <span className="text-[9px] text-slate-600 font-medium">A live list of proof found by the system.</span>
          </div>
          <span className="text-[10px] font-mono text-slate-500 font-bold">READY</span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
          <AnimatePresence mode="popLayout">
            {extractions.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-600 opacity-50">
                <FileSearch className="h-12 w-12 mb-2" />
                <p className="text-xs font-mono">WAITING FOR DOCUMENT UPLOAD...</p>
              </div>
            ) : (
              extractions.map((ext, i) => (
                <motion.div
                  key={`${ext.criterionId}-${i}`}
                  initial={{ opacity: 0, x: -10, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group relative border-l border-white/10 pl-4 py-2 hover:bg-white/[0.02] transition-colors rounded-r-md"
                >
                  <div className="absolute -left-[1px] top-0 h-4 w-[2px] bg-blue-500 group-hover:h-full transition-all duration-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                  
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                       <span className="text-[10px] font-black text-blue-500/80 uppercase tracking-widest">Data Found</span>
                       <span className="h-1 w-1 rounded-full bg-slate-700" />
                       <span className="text-[9px] font-mono text-slate-500 italic">SIG: {Math.random().toString(36).substring(7).toUpperCase()}</span>
                    </div>
                    <span className="text-[9px] font-mono text-emerald-500 font-black px-1.5 py-0.5 rounded border border-emerald-500/20 bg-emerald-500/5">CONF_{Math.round(ext.confidence * 100)}%</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="bg-blue-500/5 rounded p-2.5 border border-blue-500/10 group-hover:border-blue-500/30 transition-colors">
                      <p className="text-[11px] font-mono text-emerald-400 leading-relaxed font-bold">
                        {'> '}
                        <motion.span
                           initial={{ opacity: 0 }}
                           animate={{ opacity: 1 }}
                           transition={{ duration: 0.8, delay: (i * 0.1) + 0.3 }}
                        >
                          {ext.value}
                        </motion.span>
                      </p>
                    </div>
                    {ext.snippet && (
                      <div className="bg-white/5 rounded p-2.5 mt-1 border border-white/5">
                        <p className="text-[10px] text-slate-500 leading-relaxed font-medium">
                          <span className="text-blue-400 font-black mr-1">[CONTEXT]</span>
                          "...{ext.snippet}..."
                        </p>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-[9px] text-slate-600 font-black px-1 mt-1 uppercase tracking-tighter">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-700">Source:</span>
                        <span className="text-slate-400">{ext.source}</span>
                      </div>
                      {ext.page && (
                         <div className="flex items-center gap-2">
                           <span className="text-slate-700">Index:</span>
                           <span className="text-slate-400">P.{ext.page}</span>
                         </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {isExtracting && (
           <div className="absolute inset-x-0 top-0 z-20 pointer-events-none overflow-hidden h-full">
            <div className="scan-line absolute w-full" />
           </div>
        )}
      </div>
    </section>
  );
}
