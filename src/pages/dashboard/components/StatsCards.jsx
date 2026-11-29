import React from "react";
import { Film, Sparkles, Clock, Zap, Flame } from "lucide-react";

export default function StatsCards({ totalVideos, totalClips, remainingMinutes, avgProcessingTime }) {
  const stats = [
    {
      label: "Videos Uploaded",
      value: totalVideos || 4,
      sub: "+2 this week",
      icon: Film,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Clips Generated",
      value: totalClips || 18,
      sub: "+8 high retention",
      icon: Flame,
      color: "text-pink-400",
      bg: "bg-pink-500/10",
    },
    {
      label: "Processing Minutes",
      value: `${remainingMinutes ?? 85}m`,
      sub: "85 / 120 quota left",
      icon: Zap,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      label: "Avg Render Speed",
      value: avgProcessingTime || "1.8 min",
      sub: "CUDA acceleration on",
      icon: Clock,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s, idx) => {
        const Icon = s.icon;
        return (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800/80 flex flex-col justify-between hover:border-slate-700 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {s.label}
              </span>
              <div className={`w-8 h-8 rounded-lg ${s.bg} ${s.color} flex items-center justify-center`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {s.value}
              </div>
              <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                <span>{s.sub}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
