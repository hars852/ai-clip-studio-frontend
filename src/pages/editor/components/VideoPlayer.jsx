import { Play, Pause, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { SUBTITLE_PRESETS } from "../../../utils/constants";
import { Button, Card } from "../../../components/ui";

const FONT_SIZE_CLASSES = {
  small: "text-xs",
  medium: "text-sm",
  large: "text-lg",
};

const TEXT_COLOR_CLASSES = {
  "#facc15": "text-yellow-400",
  "#34d399": "text-emerald-400",
  "#22d3ee": "text-cyan-400",
  "#ffffff": "text-white",
  "#f43f5e": "text-rose-500",
};

export default function VideoPlayer({
  aspectRatio,
  subtitlePreset,
  fontSize,
  textColor,
  currentTime,
  endSeconds,
  isPlaying,
  onTogglePlay,
  onRestart,
  editedTranscript,
  clip,
  isMuted,
  onToggleMute,
}) {
  const presetConfig =
    SUBTITLE_PRESETS.find((p) => p.id === subtitlePreset) || SUBTITLE_PRESETS[0];

  const tokens = clip?.transcriptTokens || [];
  const currentTokenIndex = tokens.findIndex(
    (t) => currentTime >= t.start && currentTime <= t.end + 0.3
  );

  const fontSizeClass = FONT_SIZE_CLASSES[fontSize] || FONT_SIZE_CLASSES.medium;
  const activeColorClass = TEXT_COLOR_CLASSES[textColor] || presetConfig.color;

  return (
    <Card
      padding="lg"
      className="rounded-3xl bg-slate-950/70 flex flex-col items-center justify-center relative"
    >
      <div
        className={`relative bg-black rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-800 transition-all duration-300 flex items-center justify-center ${
          aspectRatio === "9:16"
            ? "w-[270px] sm:w-[310px] aspect-[9/16]"
            : aspectRatio === "1:1"
            ? "w-[340px] sm:w-[390px] aspect-square"
            : "w-full max-w-[560px] aspect-video"
        }`}
      >
        <img
          src={
            clip?.thumbnail ||
            "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&auto=format&fit=crop&q=80"
          }
          alt="Preview frame"
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />

        <div className="absolute bottom-12 inset-x-4 flex flex-col items-center text-center select-none pointer-events-none px-2 z-10">
          <div
            className={`px-3 py-1.5 rounded-lg border transition-all duration-150 shadow-xl ${presetConfig.bg} ${presetConfig.border} ${presetConfig.font} ${fontSizeClass}`}
          >
            {tokens.length > 0 ? (
              <div className="flex flex-wrap items-center justify-center gap-1.5 leading-snug">
                {tokens.map((tok, idx) => {
                  const isWordActive =
                    idx === (currentTokenIndex >= 0 ? currentTokenIndex : 2);
                  return (
                    <span
                      key={idx}
                      className={`transition-all duration-100 ${
                        isWordActive
                          ? `${activeColorClass} scale-125 font-black drop-shadow-[0_0_12px_rgba(250,204,21,0.8)]`
                          : "text-white/80"
                      }`}
                    >
                      {tok.text}
                    </span>
                  );
                })}
              </div>
            ) : (
              <span className={activeColorClass}>
                {editedTranscript?.slice(0, 50) || "Captions will appear here..."}
              </span>
            )}
          </div>
        </div>

        <div className="absolute top-3 left-3 text-[10px] text-white/50 font-mono flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          {aspectRatio} SAFE ZONE
        </div>

        <div className="absolute top-3 right-3 text-[10px] text-white/70 font-mono bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm">
          {currentTime.toFixed(1)}s
        </div>
      </div>

      <div className="w-full max-w-sm mt-5 bg-slate-900 border border-slate-800 rounded-2xl p-2.5 flex items-center justify-between shadow-lg">
        <Button
          variant="ghost"
          size="sm"
          iconOnly
          icon={RotateCcw}
          aria-label="Restart from clip start"
          onClick={onRestart}
        />

        <Button
          variant="primary"
          size="md"
          iconOnly
          icon={isPlaying ? Pause : Play}
          aria-label={isPlaying ? "Pause playback" : "Play clip"}
          onClick={onTogglePlay}
        />

        <Button
          variant="ghost"
          size="sm"
          iconOnly
          icon={isMuted ? VolumeX : Volume2}
          aria-label={isMuted ? "Unmute audio" : "Mute audio"}
          onClick={onToggleMute}
        />

        <div className="text-xs font-mono text-slate-300 pr-2">
          <span className="text-purple-400 font-bold">{currentTime.toFixed(1)}s</span> /{" "}
          {endSeconds.toFixed(1)}s
        </div>
      </div>
    </Card>
  );
}
