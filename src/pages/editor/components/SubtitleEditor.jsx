import { Type, Check } from "lucide-react";
import { SUBTITLE_PRESETS } from "../../../utils/constants";
import { Button, Card, Textarea } from "../../../components/ui";

const SWATCH_COLORS = [
  { hex: "#facc15", bgClass: "bg-yellow-400", label: "Yellow" },
  { hex: "#34d399", bgClass: "bg-emerald-400", label: "Emerald" },
  { hex: "#22d3ee", bgClass: "bg-cyan-400", label: "Cyan" },
  { hex: "#ffffff", bgClass: "bg-white", label: "White" },
  { hex: "#f43f5e", bgClass: "bg-rose-500", label: "Rose" },
];

export default function SubtitleEditor({
  subtitlePreset,
  onPresetChange,
  fontSize,
  onFontSizeChange,
  textColor,
  onTextColorChange,
  editedTranscript,
  onTranscriptChange,
}) {
  return (
    <Card padding="md" className="space-y-4">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider">
        <Type className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
        Subtitle Presets &amp; Style
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {SUBTITLE_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => {
              onPresetChange(preset.id);
              onTextColorChange(preset.highlightColor);
            }}
            className={`p-3 rounded-xl border text-left transition-all relative cursor-pointer ${
              subtitlePreset === preset.id
                ? "bg-purple-600/20 border-purple-500 shadow-sm"
                : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
            }`}
          >
            <div className="text-xs font-bold text-white">{preset.name}</div>
            <div className={`text-[11px] mt-1 ${preset.color} ${preset.font}`}>
              &quot;VIRAL HOOK&quot;
            </div>
            {subtitlePreset === preset.id && (
              <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-purple-500 text-white flex items-center justify-center">
                <Check className="w-2.5 h-2.5" />
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800/80">
        <div>
          <span className="block text-[11px] font-semibold text-slate-400 mb-1.5">
            Font Size
          </span>
          <div className="flex items-center gap-1.5">
            {["small", "medium", "large"].map((s) => (
              <Button
                key={s}
                size="sm"
                variant={fontSize === s ? "outline" : "secondary"}
                onClick={() => onFontSizeChange(s)}
                className="flex-1 capitalize"
              >
                {s}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-[11px] font-semibold text-slate-400 mb-1.5">
            Highlight Color
          </span>
          <div className="flex items-center gap-2 pt-1">
            {SWATCH_COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                aria-label={`Select ${c.label} highlight color`}
                onClick={() => onTextColorChange(c.hex)}
                className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${c.bgClass} ${
                  textColor === c.hex ? "scale-110 border-purple-400 ring-2 ring-white/50" : "border-transparent"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <Textarea
        label="Editable Spoken Words"
        rows={3}
        resize="none"
        value={editedTranscript}
        onChange={(e) => onTranscriptChange(e.target.value)}
      />
    </Card>
  );
}
