import React from "react";
import { SlidersHorizontal } from "lucide-react";

export default function TrimControls({
  startSeconds,
  endSeconds,
  onStartChange,
  onEndChange,
}) {
  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider">
        <SlidersHorizontal className="w-3.5 h-3.5 text-purple-400" />
        Start & End Trim Boundaries
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs text-slate-400 mb-1.5">
            <span>Clip Start Timestamp</span>
            <span className="font-mono text-slate-100 font-semibold">
              {startSeconds.toFixed(1)}s
            </span>
          </div>
          <input
            type="range"
            min="0"
            max={Math.max(0, endSeconds - 3)}
            step="0.1"
            value={startSeconds}
            onChange={(e) => onStartChange(parseFloat(e.target.value))}
            className="w-full accent-purple-500 h-1.5 bg-slate-950 rounded-lg cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs text-slate-400 mb-1.5">
            <span>Clip End Timestamp</span>
            <span className="font-mono text-slate-100 font-semibold">
              {endSeconds.toFixed(1)}s
            </span>
          </div>
          <input
            type="range"
            min={startSeconds + 3}
            max="300"
            step="0.1"
            value={endSeconds}
            onChange={(e) => onEndChange(parseFloat(e.target.value))}
            className="w-full accent-purple-500 h-1.5 bg-slate-950 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
