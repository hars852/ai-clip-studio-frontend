import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Download } from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { selectEditor, selectClips } from "../../redux/selectors";
import {
  setTrimRange,
  setCurrentTime,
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
import { PageHeader } from "../../components/layout/PageHeader";
import { Button, Badge } from "../../components/ui";
import toast from "react-hot-toast";

export default function VideoEditor() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const editor = useAppSelector(selectEditor);
  const clips = useAppSelector(selectClips);

  useEffect(() => {
    if (!editor.selectedClip && clips.length > 0) {
      dispatch(loadClipIntoEditor(clips[0]));
    }
  }, [editor.selectedClip, clips, dispatch]);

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
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader
        title={editor.selectedClip?.title || "Video Editor"}
        subtitle="Fine-tune trim markers, select subtitle presets, and export vertical clips"
        badge={
          <Badge variant="primary" size="xs">
            {editor.aspectRatio}
          </Badge>
        }
        onBack={() => navigate("/clips")}
        actions={
          <>
            <Button onClick={handleSaveChanges} variant="secondary" size="sm">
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
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <VideoPlayer
            aspectRatio={editor.aspectRatio}
            subtitlePreset={editor.subtitlePreset}
            fontSize={editor.fontSize}
            textColor={editor.textColor}
            currentTime={editor.currentTime}
            endSeconds={editor.endSeconds}
            isPlaying={editor.isPlaying}
            onTogglePlay={() => dispatch(togglePlaying())}
            onRestart={() => dispatch(setCurrentTime(editor.startSeconds))}
            editedTranscript={editor.editedTranscript}
            clip={editor.selectedClip}
            isMuted={editor.isMuted}
            onToggleMute={() => dispatch(toggleMute())}
          />

          <Timeline
            startSeconds={editor.startSeconds}
            endSeconds={editor.endSeconds}
            currentTime={editor.currentTime}
            onSeek={(t) => dispatch(setCurrentTime(t))}
          />
        </div>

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
