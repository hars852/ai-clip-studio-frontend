import { Scissors } from "lucide-react";
import { Card } from "../../../components/ui";

const WAVEFORM_HEIGHTS = [
  "h-3", "h-6", "h-4", "h-8", "h-5", "h-7", "h-3", "h-9", "h-6", "h-4",
  "h-7", "h-5", "h-8", "h-4", "h-6", "h-3", "h-8", "h-5", "h-7", "h-4",
  "h-6", "h-9", "h-5", "h-3", "h-7", "h-4", "h-8", "h-6", "h-4", "h-5",
];

export default function Timeline({ startSeconds, endSeconds, currentTime, onSeek }) {
  const duration = Math.max(1, endSeconds - startSeconds);
  const progressPercent = Math.min(
    100,
    Math.max(0, ((currentTime - startSeconds) / duration) * 100)
  );

  return (
    <Card padding="md" className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider">
          <Scissors className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
          Interactive Video Timeline
        </div>
        <span className="text-xs font-mono font-semibold text-purple-400">
          Duration: {duration.toFixed(1)}s
        </span>
      </div>

      <div
        role="slider"
        tabIndex={0}
        aria-label="Clip playback timeline"
        aria-valuemin={startSeconds}
        aria-valuemax={endSeconds}
        aria-valuenow={currentTime}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const ratio = Math.max(0, Math.min(1, clickX / rect.width));
          const newTime = startSeconds + ratio * duration;
          onSeek(parseFloat(newTime.toFixed(1)));
        }}
        className="relative h-12 bg-slate-950 rounded-xl overflow-hidden cursor-pointer border border-slate-800 flex items-center px-1"
      >
        <div className="absolute inset-0 flex items-center justify-around opacity-30 pointer-events-none">
          {WAVEFORM_HEIGHTS.map((heightClass, i) => (
            <div key={i} className={`w-1 bg-purple-500 rounded-full ${heightClass}`} />
          ))}
        </div>

        <div
          className="absolute inset-y-0 left-0 bg-purple-600/20 border-r-2 border-purple-500 transition-all pointer-events-none"
          style={{ width: `${progressPercent}%` }}
        />

        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg pointer-events-none z-10"
          style={{ left: `${progressPercent}%` }}
        >
          <div className="w-3 h-3 rounded-full bg-white -ml-1 -mt-1 shadow" />
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>Start: {startSeconds.toFixed(1)}s</span>
        <span className="text-white font-bold">Now: {currentTime.toFixed(1)}s</span>
        <span>End: {endSeconds.toFixed(1)}s</span>
      </div>
    </Card>
  );
}
