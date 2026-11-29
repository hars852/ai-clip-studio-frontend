import React from "react";
import { Layers, Smartphone, Square, Monitor } from "lucide-react";
import { ASPECT_RATIOS } from "../../../utils/constants";

export default function AspectRatioSelector({ aspectRatio, onAspectRatioChange }) {
  const iconMap = {
    Smartphone,
    Square,
    Monitor,
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-3">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider">
        <Layers className="w-3.5 h-3.5 text-purple-400" />
        Aspect Ratio & Reframe
      </div>

      <div className="grid grid-cols-3 gap-2">
        {ASPECT_RATIOS.map((fmt) => {
          const Icon = iconMap[fmt.icon] || Smartphone;
          return (
            <button
              key={fmt.id}
              onClick={() => onAspectRatioChange(fmt.id)}
              className={`p-2.5 rounded-xl border flex flex-col items-center text-center transition-all ${
                aspectRatio === fmt.id
                  ? "bg-purple-600/20 border-purple-500 text-white shadow-sm"
                  : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <Icon className="w-4 h-4 mb-1" />
              <span className="text-xs font-bold">{fmt.label}</span>
              <span className="text-[10px] text-slate-400">{fmt.sub}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
