import React from "react";
import { Terminal } from "lucide-react";

export default function ProcessingLogs({ logs, isFinished }) {
  return (
    <div className="rounded-2xl bg-black/90 border border-slate-800 overflow-hidden shadow-xl">
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950 border-b border-slate-800 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-purple-400" />
          <span className="font-mono text-xs text-slate-300">
            pipeline_worker_stdout.log
          </span>
        </div>
        <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          LIVE PIPELINE
        </span>
      </div>

      <div className="p-4 font-mono text-xs text-slate-300 space-y-1.5 max-h-52 overflow-y-auto bg-slate-950/80">
        {logs.map((log, idx) => (
          <div key={idx} className="flex items-start gap-2">
            <span className="text-purple-500 select-none">&gt;</span>
            <span
              className={
                log.includes("LLM") || log.includes("ranking")
                  ? "text-amber-300"
                  : log.includes("FFmpeg") || log.includes("Render")
                  ? "text-emerald-300"
                  : "text-slate-300"
              }
            >
              {log}
            </span>
          </div>
        ))}
        {!isFinished && (
          <div className="flex items-center gap-2 text-slate-500 animate-pulse">
            <span className="text-purple-500">&gt;</span>
            <span>processing neural speech & scene vectors...</span>
          </div>
        )}
      </div>
    </div>
  );
}
