import React from "react";
import { Flame, Clock, Play, Sliders, Download, Trash2 } from "lucide-react";
import Badge from "../../../components/common/Badge";

export default function ClipCard({ clip, onEdit, onExport, onDelete }) {
  return (
    <div className="group rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-purple-500/50 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 shadow-xl shadow-black/40">
      {/* 9:16 Styled Aspect Preview Container */}
      <div className="relative aspect-[9/12] w-full bg-slate-950 overflow-hidden flex items-center justify-center">
        <img
          src={clip.thumbnail}
          alt={clip.title}
          className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-black/60" />

        {/* Viral Score Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-600/90 backdrop-blur-md text-white text-xs font-extrabold shadow-lg shadow-purple-600/40">
          <Flame className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
          <span>Viral Score {clip.score}/100</span>
        </div>

        {/* Aspect Ratio */}
        <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono text-slate-300 border border-slate-800">
          {clip.aspectRatio || "9:16"}
        </div>

        {/* Dynamic Subtitle Highlight Overlay */}
        <div className="absolute bottom-5 inset-x-3 text-center">
          <div className="inline-block px-3 py-1 rounded bg-black/90 border border-amber-400 text-amber-300 font-black text-xs uppercase tracking-tight shadow-lg">
            "{clip.hook?.slice(0, 42)}..."
          </div>
        </div>

        {/* Hover Action Center */}
        <button
          onClick={() => onEdit(clip)}
          className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-purple-600/90 text-white flex items-center justify-center shadow-xl shadow-purple-600/50 opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110 duration-200"
          title="Open in Editor"
        >
          <Play className="w-5 h-5 fill-white ml-0.5" />
        </button>
      </div>

      {/* Details & Reasoning */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-mono flex items-center gap-1 text-slate-300 text-[11px]">
              <Clock className="w-3.5 h-3.5 text-purple-400" />
              {clip.duration} ({clip.startSeconds}s - {clip.endSeconds}s)
            </span>
            <Badge variant="purple" size="xs">
              {clip.category || "Highlight"}
            </Badge>
          </div>

          <h3 className="font-bold text-slate-100 text-sm leading-snug group-hover:text-purple-300 transition-colors line-clamp-2">
            {clip.title}
          </h3>

          <p className="text-xs text-slate-400 mt-2 line-clamp-2">
            <strong className="text-purple-400 font-medium">Why viral: </strong>
            {clip.reason}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center gap-2">
          <button
            onClick={() => onEdit(clip)}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 hover:text-white border border-purple-500/30 text-xs font-semibold transition-colors"
          >
            <Sliders className="w-3.5 h-3.5" />
            Edit & Reframe
          </button>
          <button
            onClick={() => onExport(clip)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
            title="Export Clip"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete(clip.id)}
            className="p-2 text-slate-500 hover:text-rose-400 rounded-xl hover:bg-slate-800 transition-colors"
            title="Delete clip"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
