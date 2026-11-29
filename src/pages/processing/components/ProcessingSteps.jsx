import React from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { PROCESSING_STAGES } from "../../../utils/constants";

export default function ProcessingSteps({ currentStageIndex, progress }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {PROCESSING_STAGES.map((s, idx) => {
        const isDone = currentStageIndex > idx || progress >= 100;
        const isCurrent = currentStageIndex === idx && progress < 100;

        return (
          <div
            key={s.id}
            className={`p-3.5 rounded-2xl border transition-all ${
              isDone
                ? "bg-slate-900/60 border-emerald-500/40 text-slate-200"
                : isCurrent
                ? "bg-purple-950/20 border-purple-500 shadow-lg shadow-purple-500/10 text-white"
                : "bg-slate-950/40 border-slate-800/80 text-slate-500"
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                Stage {s.id}/9
              </span>
              {isDone ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : isCurrent ? (
                <Loader2 className="w-4 h-4 text-purple-400 animate-spin" />
              ) : (
                <div className="w-3 h-3 rounded-full border border-slate-700" />
              )}
            </div>
            <div className="text-xs font-bold truncate">{s.name}</div>
            <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
              {s.desc}
            </div>
          </div>
        );
      })}
    </div>
  );
}
