import React from "react";
import { Type, Palette, Check } from "lucide-react";
import { SUBTITLE_PRESETS } from "../../../utils/constants";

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
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider">
        <Type className="w-3.5 h-3.5 text-purple-400" />
        Subtitle Presets & Style
      </div>

      {/* Preset Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        {SUBTITLE_PRESETS.map((preset) => (
          <button
            key={preset.id}
            onClick={() => {
              onPresetChange(preset.id);
              onTextColorChange(preset.highlightColor);
            }}
            className={`p-3 rounded-xl border text-left transition-all relative ${
              subtitlePreset === preset.id
                ? "bg-purple-600/20 border-purple-500 shadow-sm"
                : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
            }`}
          >
            <div className="text-xs font-bold text-white">{preset.name}</div>
            <div className={`text-[11px] mt-1 ${preset.color} ${preset.font}`}>
              "VIRAL HOOK"
            </div>
            {subtitlePreset === preset.id && (
              <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-purple-500 text-white flex items-center justify-center">
                <Check className="w-2.5 h-2.5" />
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Size and Color Customization */}
      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800/80">
        <div>
          <label className="block text-[11px] font-semibold text-slate-400 mb-1.5">
            Font Size
          </label>
          <div className="flex items-center gap-1.5">
            {["small", "medium", "large"].map((s) => (
              <button
                key={s}
                onClick={() => onFontSizeChange(s)}
                className={`flex-1 py-1 text-xs rounded-lg border font-medium capitalize ${
                  fontSize === s
                    ? "bg-purple-500/20 border-purple-500 text-white"
                    : "bg-slate-950 border-slate-800 text-slate-400"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-400 mb-1.5">
            Highlight Color
          </label>
          <div className="flex items-center gap-2">
            {["#facc15", "#34d399", "#22d3ee", "#ffffff", "#f43f5e"].map((c) => (
              <button
                key={c}
                onClick={() => onTextColorChange(c)}
                className={`w-6 h-6 rounded-full border-2 transition-transform ${
                  textColor === c ? "scale-110 border-white" : "border-transparent"
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Editable Transcript Text Area */}
      <div className="pt-2">
        <label className="block text-[11px] font-semibold text-slate-400 mb-1">
          Editable Spoken Words (Grammar & Typos)
        </label>
        <textarea
          rows="3"
          value={editedTranscript}
          onChange={(e) => onTranscriptChange(e.target.value)}
          className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-purple-500 font-sans leading-relaxed resize-none"
        />
      </div>
    </div>
  );
}
