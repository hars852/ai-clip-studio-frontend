import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { 
  UploadCloud, 
  FileCheck2, 
  Sparkles, 
  Check, 
  X, 
  Film,
  Smartphone,
  Square,
  Monitor
} from "lucide-react";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { selectUi, selectIsUploading } from "../../../redux/selectors";
import { closeUploadModal } from "../../../redux/slices/uiSlice";
import { uploadVideoAction } from "../../../redux/slices/videoSlice";
import { addProject } from "../../../redux/slices/projectSlice";
import { videoUploadSchema } from "../../../utils/validators";
import { ASPECT_RATIOS, SUBTITLE_PRESETS } from "../../../utils/constants";
import Modal from "../../../components/common/Modal";
import Button from "../../../components/common/Button";
import Input from "../../../components/common/Input";
import toast from "react-hot-toast";

export default function VideoUploadModal() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isUploadModalOpen } = useAppSelector(selectUi);
  const isUploading = useAppSelector(selectIsUploading);

  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedRatio, setSelectedRatio] = useState("9:16");
  const [selectedPreset, setSelectedPreset] = useState("hormozi");
  const [autoReframe, setAutoReframe] = useState(true);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(videoUploadSchema),
    defaultValues: {
      title: "Building Micro-SaaS With Zero Capital (Full Blueprint)",
      aspectRatio: "9:16",
      captionStyle: "hormozi",
      clipStrategy: "viral_hooks",
      autoReframe: true,
    },
  });

  const handleClose = () => {
    reset();
    setSelectedFile(null);
    dispatch(closeUploadModal());
  };

  const handleFileDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      setValue("title", file.name.replace(/\.[^/.]+$/, ""));
    }
  };

  const handlePickDemo = () => {
    setSelectedFile({
      name: "keynote_startup_scale.mp4",
      size: "185 MB",
      duration: "28:40",
    });
    setValue("title", "Keynote: How We Scaled To 100k Users");
    toast.success("Demo video loaded!");
  };

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("aspectRatio", selectedRatio);
    formData.append("captionStyle", selectedPreset);
    formData.append("autoReframe", autoReframe);
    if (selectedFile instanceof File) {
      formData.append("file", selectedFile);
    }

    try {
      const uploaded = await dispatch(
        uploadVideoAction({ formData, onProgress: () => {} })
      ).unwrap();

      // Create matching project in Redux
      dispatch(
        addProject({
          id: "proj_" + uploaded.id,
          title: uploaded.title,
          status: "processing",
          duration: uploaded.duration,
          clipsCount: 3,
          thumbnail: uploaded.thumbnail,
          createdAt: "Just now",
        })
      );

      toast.success("Video queued for processing!");
      handleClose();
      navigate("/processing", { state: { video: uploaded } });
    } catch (err) {
      toast.error(err || "Failed to upload video");
    }
  };

  return (
    <Modal
      isOpen={isUploadModalOpen}
      onClose={handleClose}
      title="Upload Video for AI Clipping"
      subtitle="Extract high-retention vertical clips with automated subtitles"
      icon={UploadCloud}
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Dropzone */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleFileDrop}
          className="border-2 border-dashed border-slate-700 hover:border-purple-500/80 rounded-2xl p-6 bg-slate-950/40 flex flex-col items-center justify-center text-center transition-colors relative"
        >
          <input
            type="file"
            accept="video/mp4,video/quicktime,video/webm"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                const file = e.target.files[0];
                setSelectedFile(file);
                setValue("title", file.name.replace(/\.[^/.]+$/, ""));
              }
            }}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />

          {selectedFile ? (
            <div className="flex items-center gap-3 text-left p-3 rounded-xl bg-purple-950/30 border border-purple-800/40 w-full">
              <div className="w-10 h-10 rounded-lg bg-purple-600/20 text-purple-400 flex items-center justify-center shrink-0">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm text-white truncate">
                  {selectedFile.name}
                </div>
                <div className="text-xs text-slate-400">
                  {selectedFile.size || "185 MB"} • Ready for FFprobe inspection
                </div>
              </div>
              <span className="text-xs font-semibold px-2 py-1 rounded bg-purple-500/20 text-purple-300">
                Ready
              </span>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-3">
                <UploadCloud className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-slate-200">
                Drag and drop MP4 or MOV here, or{" "}
                <span className="text-purple-400 underline">browse</span>
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Supports up to 2GB • Recommended 1080p landscape
              </p>
              <button
                type="button"
                onClick={handlePickDemo}
                className="mt-3 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-purple-300 font-medium border border-slate-700 transition-colors"
              >
                ✨ Click to load Demo Video (Instant)
              </button>
            </>
          )}
        </div>

        {/* Title Input */}
        <Input
          label="Project Title"
          placeholder="e.g. Scaling Startup Podcast Ep 10"
          error={errors.title?.message}
          {...register("title")}
        />

        {/* Aspect Ratio Selector */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">
            Target Aspect Ratio
          </label>
          <div className="grid grid-cols-3 gap-3">
            {ASPECT_RATIOS.map((fmt) => (
              <button
                key={fmt.id}
                type="button"
                onClick={() => {
                  setSelectedRatio(fmt.id);
                  setValue("aspectRatio", fmt.id);
                }}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedRatio === fmt.id
                    ? "border-purple-500 bg-purple-500/15 text-white"
                    : "border-slate-800 bg-slate-950/40 text-slate-400 hover:border-slate-700"
                }`}
              >
                <div className="font-bold text-xs text-slate-200">{fmt.label}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{fmt.sub}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Subtitle Style Presets */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">
            Subtitle Preset
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {SUBTITLE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setSelectedPreset(preset.id);
                  setValue("captionStyle", preset.id);
                }}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  selectedPreset === preset.id
                    ? "border-purple-500 bg-purple-500/15"
                    : "border-slate-800 bg-slate-950/40 hover:border-slate-700"
                }`}
              >
                <div className="font-bold text-xs text-white">{preset.name}</div>
                <div className={`text-[10px] mt-1 ${preset.color} ${preset.font}`}>
                  "SAMPLE TEXT"
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Auto Reframe checkbox */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <label htmlFor="modal-reframe" className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
            <input
              type="checkbox"
              id="modal-reframe"
              checked={autoReframe}
              onChange={(e) => {
                setAutoReframe(e.target.checked);
                setValue("autoReframe", e.target.checked);
              }}
              className="rounded text-purple-600 bg-slate-950 border-slate-700"
            />
            <span>Enable MediaPipe Face Tracking Auto-Centering</span>
          </label>
          <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
            Active
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
          <Button variant="ghost" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            icon={Sparkles}
            loading={isUploading}
          >
            Start AI Pipeline
          </Button>
        </div>
      </form>
    </Modal>
  );
}
