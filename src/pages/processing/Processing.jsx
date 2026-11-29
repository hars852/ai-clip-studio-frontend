import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { PROCESSING_STAGES } from "../../utils/constants";
import ProcessingSteps from "./components/ProcessingSteps";
import ProcessingLogs from "./components/ProcessingLogs";
import { Badge, Button, Card, Progress } from "../../components/ui";

export default function Processing() {
  const navigate = useNavigate();
  const location = useLocation();
  const videoData = location.state?.video;

  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [progress, setProgress] = useState(12);
  const [logs, setLogs] = useState([
    "[Stage 1] Initializing upload stream to private S3 bucket...",
    "[Stage 1] MP4 integrity verified: codec=h264, 1920x1080 @ 30fps",
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        const next = prev + 10;
        const stageIndex = Math.min(8, Math.floor((next / 100) * 9));
        setCurrentStageIndex(stageIndex);

        if (stageIndex === 1 && !logs.some((l) => l.includes("FFprobe"))) {
          setLogs((l) => [
            ...l,
            "[Stage 2] [FFprobe] Media duration: 24m 15s (1455s), 1 audio stream, 1 video stream",
          ]);
        } else if (stageIndex === 2 && !logs.some((l) => l.includes("FFmpeg -vn"))) {
          setLogs((l) => [
            ...l,
            "[Stage 3] [FFmpeg -vn] Extracted vocal track to /tmp/audio_16k_mono.wav",
          ]);
        } else if (stageIndex === 3 && !logs.some((l) => l.includes("Whisper"))) {
          setLogs((l) => [
            ...l,
            "[Stage 4] [Faster-Whisper] Transcribing speech segments with word timestamps...",
            "[Stage 4] [Whisper] 184 segments parsed. Language detected: en (99.4%)",
          ]);
        } else if (stageIndex === 4 && !logs.some((l) => l.includes("LLM Prompt"))) {
          setLogs((l) => [
            ...l,
            "[Stage 5] [LLM] Prompting candidate moment extraction with JSON schema...",
            "[Stage 5] [LLM] Scored 12 potential moments based on hook and topic boundary",
          ]);
        } else if (stageIndex === 5 && !logs.some((l) => l.includes("Ranked Top"))) {
          setLogs((l) => [
            ...l,
            "[Stage 6] [Clip Ranking] Ranked Top 3 clips (scores: 96, 92, 88). Overlaps pruned.",
          ]);
        } else if (stageIndex === 6 && !logs.some((l) => l.includes("MediaPipe"))) {
          setLogs((l) => [
            ...l,
            "[Stage 7] [MediaPipe] Reframing 16:9 to vertical 9:16 using speaker landmark tracking",
          ]);
        } else if (stageIndex === 7 && !logs.some((l) => l.includes("Subtitle Engine"))) {
          setLogs((l) => [
            ...l,
            "[Stage 8] [Subtitle Engine] Generated animated karaoke timing tokens for clip 1",
          ]);
        } else if (stageIndex === 8 && !logs.some((l) => l.includes("Render Complete"))) {
          setLogs((l) => [
            ...l,
            "[Stage 9] [FFmpeg Render] Encoding MP4 H.264 preview with burned-in subtitles",
            "[Stage 9] Render Complete! All clips ready for preview and export.",
          ]);
        }

        return next;
      });
    }, 750);

    return () => clearInterval(timer);
  }, [logs]);

  const isFinished = progress >= 100;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <Badge
          variant={isFinished ? "success" : "primary"}
          size="sm"
          icon={isFinished ? CheckCircle2 : Loader2}
        >
          {isFinished ? "9-Stage AI Workflow Complete" : "BullMQ Worker Active"}
        </Badge>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          {videoData?.title || "AI Processing Pipeline"}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Stage {currentStageIndex + 1} of 9: {PROCESSING_STAGES[currentStageIndex]?.name}
        </p>
      </div>

      <Card padding="lg" className="space-y-3">
        <Progress
          value={Math.min(100, progress)}
          label="Processing Progress"
          size="lg"
          variant={isFinished ? "success" : "primary"}
        />
        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
          <span>Worker: python-worker-gpu-01</span>
          <span>Target: 9:16 Shorts with burned subtitles</span>
        </div>
      </Card>

      <ProcessingSteps currentStageIndex={currentStageIndex} progress={progress} />

      <ProcessingLogs logs={logs} isFinished={isFinished} />

      <div className="flex items-center justify-between pt-2">
        {!isFinished ? (
          <Button variant="link" size="sm" onClick={() => setProgress(100)}>
            Fast-forward simulation to 100%
          </Button>
        ) : (
          <div className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> All candidate clips ready
          </div>
        )}

        <Button
          onClick={() => navigate("/clips")}
          disabled={!isFinished}
          rightIcon={ArrowRight}
          size="md"
        >
          View Generated Clips
        </Button>
      </div>
    </div>
  );
}
