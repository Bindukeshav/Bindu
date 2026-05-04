import { motion } from 'motion/react';
import { AuditStep } from '../types';
import { cn } from '../lib/utils';
import { Check, Dot } from 'lucide-react';

interface AuditTrailProps {
  steps: AuditStep[];
}

export default function AuditTrail({ steps }: AuditTrailProps) {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-500">Immutable Audit Trail</h2>
        <span className="text-[10px] font-mono text-slate-600">BLOCK_ID: {Math.random().toString(16).slice(2, 10).toUpperCase()}</span>
      </div>

      <div className="relative pl-6 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
        {steps.map((step, i) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative"
          >
            <div className={cn(
              "absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 transition-all duration-500",
              step.status === 'complete' ? "bg-emerald-500 border-emerald-500/50 scale-110 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : 
              step.status === 'current' ? "bg-blue-500 border-blue-500/50 animate-pulse scale-125 shadow-[0_0_8px_rgba(59,130,246,0.5)]" : 
              "bg-slate-800 border-slate-700"
            )}>
              {step.status === 'complete' && <Check className="h-2 w-2 text-white m-auto translate-y-[-1px]" />}
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <h3 className={cn(
                  "text-xs font-bold uppercase tracking-wide",
                  step.status === 'complete' ? "text-slate-300" :
                  step.status === 'current' ? "text-blue-400" :
                  "text-slate-600"
                )}>
                  {step.title}
                </h3>
                <span className="text-[9px] font-mono text-slate-500 italic">
                  {step.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
              </div>
              <p className={cn(
                "text-[10px] font-medium leading-normal",
                step.status === 'pending' ? "text-slate-700" : "text-slate-500"
              )}>
                {getStepDescription(step.title, step.status)}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function getStepDescription(title: string, status: AuditStep['status']) {
  if (status === 'pending') return 'Awaiting process trigger...';
  
  switch (title) {
    case 'Document Intake': return 'Validated hash and stored in secure buffer.';
    case 'Cognitive Extraction': return 'AI models processing visual and textual layers.';
    case 'Rule Evaluation': return 'Matching extracted signatures against criteria.';
    case 'Final Verification': return 'Certifying results and generating audit seal.';
    default: return 'Step completed successfully.';
  }
}
