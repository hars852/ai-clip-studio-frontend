export const APP_NAME = "AI Clip Studio";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";

export const ASPECT_RATIOS = [
  { id: "9:16", label: "9:16 Vertical", sub: "TikTok, Reels, Shorts", icon: "Smartphone" },
  { id: "1:1", label: "1:1 Square", sub: "Instagram Feed, LinkedIn", icon: "Square" },
  { id: "16:9", label: "16:9 Landscape", sub: "YouTube Highlights", icon: "Monitor" },
];

export const SUBTITLE_PRESETS = [
  {
    id: "hormozi",
    name: "Hormozi Pop",
    font: "font-black uppercase tracking-tight",
    color: "text-amber-300",
    bg: "bg-black/90",
    border: "border-amber-400",
    highlightColor: "#facc15"
  },
  {
    id: "karaoke",
    name: "Karaoke Dynamic",
    font: "font-extrabold uppercase",
    color: "text-emerald-400",
    bg: "bg-slate-900/90",
    border: "border-emerald-500",
    highlightColor: "#34d399"
  },
  {
    id: "minimal",
    name: "Clean Minimal",
    font: "font-semibold tracking-normal",
    color: "text-white",
    bg: "bg-slate-950/80",
    border: "border-slate-700",
    highlightColor: "#ffffff"
  },
  {
    id: "neon",
    name: "Cyber Neon",
    font: "font-black uppercase tracking-wider",
    color: "text-cyan-400",
    bg: "bg-purple-950/90",
    border: "border-cyan-400",
    highlightColor: "#22d3ee"
  }
];

export const EXPORT_RESOLUTIONS = [
  { id: "1080p", label: "1080p FHD", desc: "Recommended for TikTok & Reels (1080x1920)" },
  { id: "720p", label: "720p HD", desc: "Fast render for quick social sharing (720x1280)" },
  { id: "4k", label: "4K UHD", desc: "Ultra crisp studio quality (2160x3840)" }
];

export const PROCESSING_STAGES = [
  { id: 1, key: "upload", name: "Video Upload & Validation", desc: "Secure upload to private S3 object storage & integrity check" },
  { id: 2, key: "inspect", name: "Media Inspection (FFprobe)", desc: "Reading duration, framerate, resolution and codec streams" },
  { id: 3, key: "audio", name: "Audio Extraction", desc: "16kHz high-fidelity vocal track extraction via FFmpeg" },
  { id: 4, key: "transcribe", name: "Transcription (Faster-Whisper)", desc: "Timestamped neural speech-to-text with word alignments" },
  { id: 5, key: "detection", name: "AI Moment Detection", desc: "LLM semantic scoring, hook identification and retention ranking" },
  { id: 6, key: "ranking", name: "Clip Selection & Ranking", desc: "Validating sentence boundaries, deduplication, and viral scoring" },
  { id: 7, key: "reframe", name: "Video Reframing (9:16)", desc: "Speaker tracking and smart focal point centering" },
  { id: 8, key: "subtitles", name: "Subtitle Generation", desc: "Creating animated caption overlays with selected preset" },
  { id: 9, key: "render", name: "Final Video Rendering", desc: "H.264 video rendering with burned-in subtitles and AAC audio" },
];
