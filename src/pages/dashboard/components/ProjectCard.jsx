import React from "react";
import { Clock, Film, CheckCircle2, ChevronRight, Play } from "lucide-react";
import Badge from "../../../components/common/Badge";

export default function ProjectCard({ project, onClick }) {
  return (
    <div
      onClick={onClick}
      className="group rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-purple-500/40 overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-1 shadow-lg shadow-black/30 flex flex-col justify-between"
    >
      <div className="relative aspect-video w-full bg-slate-950 overflow-hidden">
        <img
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {/* Duration badge */}
        <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 backdrop-blur-sm text-[11px] font-mono text-white flex items-center gap-1">
          <Clock className="w-3 h-3 text-slate-400" />
          {project.duration}
        </div>

        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <Badge variant="success" size="xs" icon={CheckCircle2}>
            {project.status || "Ready"}
          </Badge>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <h3 className="font-semibold text-slate-100 text-sm line-clamp-2 group-hover:text-purple-300 transition-colors">
          {project.title}
        </h3>

        <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/80">
          <span className="flex items-center gap-1.5 font-medium text-purple-400">
            <Film className="w-3.5 h-3.5" />
            {project.clipsCount || 0} clips extracted
          </span>
          <span className="text-[11px] text-slate-500">
            {project.createdAt?.slice(0, 10) || "Recent"}
          </span>
        </div>
      </div>
    </div>
  );
}
