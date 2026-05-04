import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, XCircle, Info, TrendingUp, AlertTriangle, ShieldCheck, Fingerprint } from 'lucide-react';
import { EvaluationResult } from '../types';
import { cn } from '../lib/utils';

interface ResultPanelProps {
  result: EvaluationResult | null;
  isEvaluating: boolean;
}

export default function ResultPanel({ result, isEvaluating }: ResultPanelProps) {
  if (!result && !isEvaluating) return (
    <div className="glass-card flex flex-col items-center justify-center p-12 text-center opacity-40">
      <ShieldCheck className="h-12 w-12 text-slate-600 mb-4" />
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Final Decision</p>
      <p className="text-[9px] font-mono text-slate-700 mt-2">See if the company is eligible or needs a review.</p>
    </div>
  );

  return (
    <section className="space-y-6">
      <div className="flex flex-col">
        <h2 className="text-sm font-black uppercase tracking-widest text-slate-500">Final Decision</h2>
        <span className="text-[10px] text-slate-600 font-medium">See if the company is eligible or needs a review.</span>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn(
          "glass-card overflow-hidden transition-all duration-700",
          result?.eligible === 'eligible' && "neon-glow-green bg-emerald-500/[0.02]",
          result?.eligible === 'not_eligible' && "neon-glow-red bg-red-500/[0.02]",
          result?.eligible === 'needs_review' && "neon-glow-amber bg-amber-500/[0.02]",
          isEvaluating && "neon-glow-blue border-blue-500/30"
        )}
      >
        <div className="p-8 text-center space-y-6">
          <div className="flex justify-center relative">
             {isEvaluating && (
               <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-y border-blue-500/20 h-24 w-[200%] -left-1/2 overflow-hidden pointer-events-none">
                 <motion.div 
                   animate={{ x: ['-100%', '100%'] }}
                   transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                   className="h-full w-20 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent skew-x-12"
                 />
               </div>
             )}

            {isEvaluating ? (
              <motion.div 
                animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="h-24 w-24 rounded-full border-4 border-blue-600/10 border-t-blue-500 flex items-center justify-center relative z-10"
              >
                 <TrendingUp className="h-10 w-10 text-blue-500" />
              </motion.div>
            ) : (
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', damping: 12, stiffness: 100 }}
                className="relative z-10"
              >
                {result?.eligible === 'eligible' && <CheckCircle className="h-24 w-24 text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.4)]" />}
                {result?.eligible === 'not_eligible' && <XCircle className="h-24 w-24 text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.4)]" />}
                {result?.eligible === 'needs_review' && <AlertTriangle className="h-24 w-24 text-amber-500 drop-shadow-[0_0_15px_rgba(245,158,11,0.4)]" />}
              </motion.div>
            )}
          </div>

          <div className="space-y-3">
            <p className="text-[10px] font-black tracking-[0.3em] text-slate-500 uppercase">
              {isEvaluating ? "Synthesizing Dataset" : "Official Certification"}
            </p>
            <h3 className={cn(
              "text-4xl font-black uppercase tracking-tighter transition-colors duration-500",
              result?.eligible === 'eligible' && "text-emerald-400",
              result?.eligible === 'not_eligible' && "text-red-500",
              result?.eligible === 'needs_review' && "text-amber-500",
              isEvaluating && "text-blue-500 animate-pulse"
            )}>
              {isEvaluating ? "Processing..." : result?.eligible.replace('_', ' ')}
            </h3>
          </div>

          <div className="flex flex-col items-center gap-3">
             <div className="w-full max-w-[220px] bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: isEvaluating ? '75%' : `${(result?.confidence || 0) * 100}%` }}
                  className={cn(
                    "h-full transition-all duration-[1500ms] ease-out",
                    result?.eligible === 'eligible' && "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]",
                    result?.eligible === 'not_eligible' && "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]",
                    result?.eligible === 'needs_review' && "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]",
                    isEvaluating && "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                  )}
                />
             </div>
             <span className="text-[10px] font-mono text-slate-500 font-black tracking-widest">
               {isEvaluating ? "NEURAL_CONFIDENCE: CALC" : `NEURAL_CONFIDENCE: ${Math.round((result?.confidence || 0) * 100)}%`}
             </span>
          </div>
        </div>

        {!isEvaluating && result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-t border-white/5 bg-white/[0.01] p-6 space-y-6"
          >
            <div className="flex items-center gap-2 text-slate-300">
              <div className="h-6 w-1 bg-blue-500 rounded-full" />
              <span className="text-[11px] font-black uppercase tracking-widest">Cognitive Rationale</span>
            </div>
            
            <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
              {result.explanation}
            </p>

            {result.mismatches.length > 0 ? (
              <div className="space-y-3">
                <p className="text-[9px] font-black text-red-500 uppercase tracking-widest border-b border-red-500/10 pb-1">Integrity Failures Detected</p>
                {result.mismatches.map((m, i) => (
                  <div key={i} className="rounded-lg bg-red-500/5 border border-red-500/10 p-3 space-y-2">
                    <p className="text-[10px] font-black text-slate-200 uppercase tracking-tighter">{m.criterion}</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="text-[8px] font-black text-slate-500 uppercase">Requirement</span>
                        <div className="text-[10px] font-mono text-slate-400 bg-white/5 p-1.5 rounded">{m.required}</div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[8px] font-black text-slate-500 uppercase">Detection</span>
                        <div className="text-[10px] font-mono text-red-400 bg-red-500/10 p-1.5 rounded font-black">{m.extracted}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
                <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3 flex items-center gap-3">
                   <ShieldCheck className="h-5 w-5 text-emerald-400" />
                   <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">All integrity checks passed</p>
                </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
