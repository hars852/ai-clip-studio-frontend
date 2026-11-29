import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Sparkles, Download, CheckCircle2 } from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { selectEditor, selectClips } from "../../redux/selectors";
import {
  setTrimRange,
  setCurrentTime,
  setIsPlaying,
  togglePlaying,
  setAspectRatio,
  setSubtitlePreset,
  setFontSize,
  setTextColor,
  setEditedTranscript,
  toggleMute,
  setExportConfig,
  setIsExporting,
  setExportProgress,
  loadClipIntoEditor,
} from "../../redux/slices/editorSlice";
import { updateClipAction } from "../../redux/slices/clipSlice";
import VideoPlayer from "./components/VideoPlayer";
import Timeline from "./components/Timeline";
import TrimControls from "./components/TrimControls";
import SubtitleEditor from "./components/SubtitleEditor";
import AspectRatioSelector from "./components/AspectRatioSelector";
import ExportPanel from "./components/ExportPanel";
import Button from "../../components/common/Button";
import toast from "react-hot-toast";

export default function VideoEditor() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const editor = useAppSelector(selectEditor);
  const clips = useAppSelector(selectClips);

  // If no clip loaded yet, load the first demo clip
  useEffect(() => {
    if (!editor.selectedClip && clips.length > 0) {
      dispatch(loadClipIntoEditor(clips[0]));
    }
  }, [editor.selectedClip, clips, dispatch]);

  // Simulated Playback loop
  useEffect(() => {
    let timer;
    if (editor.isPlaying) {
      timer = setInterval(() => {
        const next = parseFloat((editor.currentTime + 0.2).toFixed(1));
        if (next >= editor.endSeconds) {
          dispatch(setCurrentTime(editor.startSeconds));
        } else {
          dispatch(setCurrentTime(next));
        }
      }, 200);
    }
    return () => clearInterval(timer);
  }, [editor.isPlaying, editor.currentTime, editor.startSeconds, editor.endSeconds, dispatch]);

  const handleStartExport = () => {
    dispatch(setIsExporting(true));
    dispatch(setExportProgress(10));

    let prog = 10;
    const interval = setInterval(() => {
      prog += 25;
      if (prog >= 100) {
        clearInterval(interval);
        dispatch(setExportProgress(100));
        setTimeout(() => {
          dispatch(setIsExporting(false));
          toast.success("Clip rendered successfully! Download ready.");

          // Trigger simulated download
          const blob = new Blob(
            [
              `AI Clip Studio Rendered Video\nTitle: ${editor.selectedClip?.title}\nAspect: ${editor.aspectRatio}\nRange: ${editor.startSeconds}s - ${editor.endSeconds}s\nPreset: ${editor.subtitlePreset}`,
            ],
            { type: "text/plain" }
          );
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `${(editor.selectedClip?.title || "clip").toLowerCase().replace(/\s+/g, "_")}_9x16.txt`;
          a.click();
          URL.revokeObjectURL(url);
        }, 600);
      } else {
        dispatch(setExportProgress(prog));
      }
    }, 450);
  };

  const handleSaveChanges = async () => {
    if (editor.selectedClip) {
      await dispatch(
        updateClipAction({
          id: editor.selectedClip.id,
          updates: {
            startSeconds: editor.startSeconds,
            endSeconds: editor.endSeconds,
            aspectRatio: editor.aspectRatio,
            captionStyle: editor.subtitlePreset,
            transcriptExcerpt: editor.editedTranscript,
          },
        })
      );
      toast.success("Clip parameters saved to project!");
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/clips")}
            className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span>{editor.selectedClip?.title || "Video Editor"}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 font-mono">
                {editor.aspectRatio}
              </span>
            </h1>
            <p className="text-xs text-slate-400">
              Fine-tune trim markers, select subtitle presets, and export vertical clips
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={handleSaveChanges}
            variant="secondary"
            size="sm"
          >
            Save Changes
          </Button>
          <Button
            onClick={handleStartExport}
            variant="primary"
            size="sm"
            icon={Download}
            loading={editor.isExporting}
          >
            Export Clip
          </Button>
        </div>
      </div>

      {/* Main Grid: Player on Left, Controls on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Player + Timeline */}
        <div className="lg:col-span-7 space-y-6">
          <VideoPlayer
            aspectRatio={editor.aspectRatio}
            subtitlePreset={editor.subtitlePreset}
            fontSize={editor.fontSize}
            textColor={editor.textColor}
            currentTime={editor.currentTime}
            startSeconds={editor.startSeconds}
            endSeconds={editor.endSeconds}
            isPlaying={editor.isPlaying}
            onTogglePlay={() => dispatch(togglePlaying())}
            onRestart={() => dispatch(setCurrentTime(editor.startSeconds))}
            editedTranscript={editor.editedTranscript}
            clip={editor.selectedClip}
            volume={editor.volume}
            isMuted={editor.isMuted}
            onToggleMute={() => dispatch(toggleMute())}
          />

          <Timeline
            startSeconds={editor.startSeconds}
            endSeconds={editor.endSeconds}
            currentTime={editor.currentTime}
            onSeek={(t) => dispatch(setCurrentTime(t))}
            onTrimChange={(range) => dispatch(setTrimRange(range))}
          />
        </div>

        {/* Right: Controls & Presets */}
        <div className="lg:col-span-5 space-y-5">
          <AspectRatioSelector
            aspectRatio={editor.aspectRatio}
            onAspectRatioChange={(ratio) => dispatch(setAspectRatio(ratio))}
          />

          <TrimControls
            startSeconds={editor.startSeconds}
            endSeconds={editor.endSeconds}
            onStartChange={(start) => dispatch(setTrimRange({ start }))}
            onEndChange={(end) => dispatch(setTrimRange({ end }))}
          />

          <SubtitleEditor
            subtitlePreset={editor.subtitlePreset}
            onPresetChange={(preset) => dispatch(setSubtitlePreset(preset))}
            fontSize={editor.fontSize}
            onFontSizeChange={(size) => dispatch(setFontSize(size))}
            textColor={editor.textColor}
            onTextColorChange={(color) => dispatch(setTextColor(color))}
            editedTranscript={editor.editedTranscript}
            onTranscriptChange={(text) => dispatch(setEditedTranscript(text))}
          />

          <ExportPanel
            resolution={editor.exportResolution}
            onResolutionChange={(res) => dispatch(setExportConfig({ resolution: res }))}
            burnSubtitles={editor.burnSubtitles}
            onBurnSubtitlesChange={(burn) => dispatch(setExportConfig({ burnSubtitles: burn }))}
            isExporting={editor.isExporting}
            exportProgress={editor.exportProgress}
            onStartExport={handleStartExport}
          />
        </div>
      </div>
    </div>
  );
}
