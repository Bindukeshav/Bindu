import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, CheckCircle2, AlertCircle, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { Criterion } from '../types';
import { cn } from '../lib/utils';

interface CriteriaPanelProps {
  criteria: Criterion[];
}

export default function CriteriaPanel({ criteria }: CriteriaPanelProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <aside className="h-full space-y-6 overflow-y-auto pr-2 scrollbar-hide">
      <div className="flex items-center justify-between sticky top-0 bg-[#020617]/80 backdrop-blur-md pb-4 z-10 border-b border-white/5">
        <div className="flex flex-col">
          <h2 className="text-sm font-black uppercase tracking-widest text-slate-400">Requirements Checklist</h2>
          <span className="text-[10px] text-slate-500 font-medium">The rules the company must follow to win.</span>
        </div>
        <Search className="h-4 w-4 text-slate-600" />
      </div>

      <div className="space-y-4">
        {criteria.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
            className={cn(
              "glass-card cursor-pointer group transition-all duration-500 overflow-hidden",
              item.status === 'matched' && "neon-glow-green",
              item.status === 'issue' && "neon-glow-red",
              item.status === 'pending' && "hover:border-white/20 active:scale-[0.98]"
            )}
          >
            <div className="p-4">
              <div className="mb-2 flex items-start justify-between gap-2">
                <h3 className="text-[11px] font-black leading-tight text-slate-100 uppercase tracking-tight group-hover:text-blue-400 transition-colors">
                  {item.name}
                </h3>
                <StatusBadge status={item.status} />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-black uppercase text-blue-500/60">Threshold</span>
                  <span className="text-[11px] font-mono text-emerald-500 font-bold">{item.requiredValue}</span>
                </div>
                {expandedId === item.id ? <ChevronUp className="h-3 w-3 text-slate-500" /> : <ChevronDown className="h-3 w-3 text-slate-500" />}
              </div>
            </div>

            <AnimatePresence>
              {expandedId === item.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="bg-white/[0.03] border-t border-white/5"
                >
                  <div className="p-4 pt-1">
                    <p className="text-[10px] leading-relaxed text-slate-500 font-medium whitespace-pre-wrap">
                      {item.description}
                    </p>
                    <div className="mt-3 flex gap-2">
                      <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden">
                        <div className={cn("h-full w-full", item.status === 'matched' ? 'bg-emerald-500' : 'bg-slate-700')} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </aside>
  );
}

function StatusBadge({ status }: { status: Criterion['status'] }) {
  const configs = {
    pending: { icon: Clock, text: 'IDLE', color: 'text-slate-500 bg-slate-500/5 border-slate-500/20' },
    matched: { icon: CheckCircle2, text: 'CERTIFIED', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.1)]' },
    issue: { icon: AlertCircle, text: 'FAIL', color: 'text-red-400 bg-red-500/10 border-red-500/30' }
  };

  const { icon: Icon, text, color } = configs[status];

  return (
    <div className={cn("flex items-center gap-1.5 rounded-sm border px-1.5 py-0.5 text-[8px] font-black tracking-widest", color)}>
      <Icon className="h-2.5 w-2.5" />
      {text}
    </div>
  );
}
