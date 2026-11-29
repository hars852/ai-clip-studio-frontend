import React from "react";
import { Download, Sparkles, Loader2, CheckCircle2, HardDrive } from "lucide-react";
import { EXPORT_RESOLUTIONS } from "../../../utils/constants";
import Button from "../../../components/common/Button";

export default function ExportPanel({
  resolution,
  onResolutionChange,
  burnSubtitles,
  onBurnSubtitlesChange,
  isExporting,
  exportProgress,
  onStartExport,
}) {
  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider">
        <Download className="w-3.5 h-3.5 text-purple-400" />
        Export & Rendering Settings
      </div>

      {/* Resolution selection */}
      <div className="grid grid-cols-3 gap-2">
        {EXPORT_RESOLUTIONS.map((res) => (
          <button
            key={res.id}
            onClick={() => onResolutionChange(res.id)}
            className={`p-2 rounded-xl border text-left transition-all ${
              resolution === res.id
                ? "bg-purple-600/20 border-purple-500 text-white"
                : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            <div className="font-bold text-xs">{res.label}</div>
            <div className="text-[10px] text-slate-400 mt-0.5 leading-tight">{res.desc}</div>
          </button>
        ))}
      </div>

      {/* Options */}
      <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
        <label htmlFor="chk-burn" className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            id="chk-burn"
            checked={burnSubtitles}
            onChange={(e) => onBurnSubtitlesChange(e.target.checked)}
            className="rounded text-purple-600 bg-slate-950 border-slate-700"
          />
          <span>Burn animated subtitles into video</span>
        </label>
        <span className="text-[10px] font-bold text-purple-400 font-mono">H.264 MP4</span>
      </div>

      {/* Export progress */}
      {isExporting && (
        <div className="p-3 bg-purple-950/30 border border-purple-800/40 rounded-xl space-y-2">
          <div className="flex justify-between text-xs text-purple-300 font-semibold">
            <span className="flex items-center gap-1.5">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              FFmpeg rendering video...
            </span>
            <span>{exportProgress}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
            <div
              className="h-full bg-purple-500 transition-all duration-300"
              style={{ width: `${exportProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Export Button */}
      <Button
        onClick={onStartExport}
        loading={isExporting}
        icon={Sparkles}
        size="md"
        className="w-full"
      >
        {isExporting ? "Rendering Video..." : "Export & Download MP4"}
      </Button>
    </div>
  );
}
