import { Flame, Clock, Play, Sliders, Download, Trash2 } from "lucide-react";
import { Badge, Button, Card, Tooltip } from "../../../components/ui";

export default function ClipCard({ clip, onEdit, onExport, onDelete }) {
  return (
    <Card
      variant="elevated"
      padding="none"
      className="group rounded-3xl hover:border-purple-500/50 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1"
    >
      <div className="relative aspect-[9/12] w-full bg-slate-950 overflow-hidden flex items-center justify-center">
        <img
          src={clip.thumbnail}
          alt={clip.title}
          className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-black/60" />

        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-600/90 backdrop-blur-md text-white text-xs font-extrabold shadow-lg shadow-purple-600/40">
          <Flame className="w-3.5 h-3.5 text-amber-300 fill-amber-300" aria-hidden="true" />
          <span>Viral Score {clip.score}/100</span>
        </div>

        <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono text-slate-300 border border-slate-800">
          {clip.aspectRatio || "9:16"}
        </div>

        <div className="absolute bottom-5 inset-x-3 text-center">
          <div className="inline-block px-3 py-1 rounded bg-black/90 border border-amber-400 text-amber-300 font-black text-xs uppercase tracking-tight shadow-lg">
            &quot;{clip.hook?.slice(0, 42)}...&quot;
          </div>
        </div>

        <button
          type="button"
          onClick={() => onEdit(clip)}
          aria-label={`Edit ${clip.title}`}
          className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-purple-600/90 text-white flex items-center justify-center shadow-xl shadow-purple-600/50 opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110 duration-200 cursor-pointer"
        >
          <Play className="w-5 h-5 fill-white ml-0.5" />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-mono flex items-center gap-1 text-slate-300 text-[11px]">
              <Clock className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
              {clip.duration} ({clip.startSeconds}s - {clip.endSeconds}s)
            </span>
            <Badge variant="primary" size="xs">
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

        <div className="pt-3 border-t border-slate-800/80 flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            icon={Sliders}
            onClick={() => onEdit(clip)}
            className="flex-1"
          >
            Edit &amp; Reframe
          </Button>
          <Tooltip content="Export Clip">
            <Button
              variant="secondary"
              size="sm"
              iconOnly
              icon={Download}
              aria-label={`Export ${clip.title}`}
              onClick={() => onExport(clip)}
            />
          </Tooltip>
          <Tooltip content="Delete Clip">
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              icon={Trash2}
              aria-label={`Delete ${clip.title}`}
              onClick={() => onDelete(clip.id)}
              className="text-slate-500 hover:text-rose-400"
            />
          </Tooltip>
        </div>
      </div>
    </Card>
  );
}
