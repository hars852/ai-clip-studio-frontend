import React from "react";
import { Clock, Film, Trash2, ExternalLink, HardDrive } from "lucide-react";
import Badge from "../../../components/common/Badge";

export default function VideoCard({ video, onSelect, onDelete }) {
  return (
    <div className="group rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-purple-500/40 overflow-hidden transition-all duration-200 flex flex-col justify-between shadow-lg">
      <div 
        onClick={() => onSelect(video)} 
        className="relative aspect-video w-full bg-slate-950 overflow-hidden cursor-pointer"
      >
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 backdrop-blur-sm text-[11px] font-mono text-white flex items-center gap-1">
          <Clock className="w-3 h-3 text-slate-400" />
          {video.duration}
        </div>

        <div className="absolute top-2.5 left-2.5">
          <Badge variant="success" size="xs">
            {video.resolution || "1080p"}
          </Badge>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <h3 
          onClick={() => onSelect(video)}
          className="font-semibold text-slate-100 text-sm line-clamp-2 hover:text-purple-300 cursor-pointer transition-colors"
        >
          {video.title}
        </h3>

        <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/80">
          <span className="flex items-center gap-1 text-[11px] font-mono">
            <HardDrive className="w-3 h-3 text-slate-500" />
            {video.size}
          </span>
          <span className="flex items-center gap-1 font-medium text-purple-400">
            <Film className="w-3 h-3" />
            {video.clipsCount || 0} clips
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(video.id);
            }}
            className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition-colors"
            title="Delete video"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
