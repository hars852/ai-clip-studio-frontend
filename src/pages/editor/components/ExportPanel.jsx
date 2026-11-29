import { Download, Sparkles } from "lucide-react";
import { EXPORT_RESOLUTIONS } from "../../../utils/constants";
import { Badge, Button, Card, Checkbox, Progress } from "../../../components/ui";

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
    <Card padding="md" className="space-y-4">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider">
        <Download className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
        Export &amp; Rendering Settings
      </div>

      <div className="grid grid-cols-3 gap-2">
        {EXPORT_RESOLUTIONS.map((res) => (
          <button
            key={res.id}
            type="button"
            onClick={() => onResolutionChange(res.id)}
            className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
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

      <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
        <Checkbox
          label="Burn animated subtitles into video"
          checked={burnSubtitles}
          onChange={(e) => onBurnSubtitlesChange(e.target.checked)}
        />
        <Badge variant="primary" size="xs">
          H.264 MP4
        </Badge>
      </div>

      {isExporting && (
        <div className="p-3 bg-purple-950/30 border border-purple-800/40 rounded-xl">
          <Progress
            value={exportProgress}
            label="FFmpeg rendering video..."
            size="sm"
          />
        </div>
      )}

      <Button
        onClick={onStartExport}
        loading={isExporting}
        icon={Sparkles}
        fullWidth
      >
        {isExporting ? "Rendering Video..." : "Export & Download MP4"}
      </Button>
    </Card>
  );
}
