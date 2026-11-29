import { createSlice } from "@reduxjs/toolkit";

const editorSlice = createSlice({
  name: "editor",
  initialState: {
    selectedClip: null,
    startSeconds: 0,
    endSeconds: 30,
    currentTime: 0,
    isPlaying: false,
    aspectRatio: "9:16",
    subtitlePreset: "hormozi",
    fontSize: "medium", // 'small' | 'medium' | 'large'
    textColor: "#facc15",
    editedTranscript: "",
    isMuted: false,
    volume: 1,
    exportResolution: "1080p",
    exportFormat: "mp4",
    burnSubtitles: true,
    isExporting: false,
    exportProgress: 0,
  },
  reducers: {
    loadClipIntoEditor(state, action) {
      const clip = action.payload;
      state.selectedClip = clip;
      state.startSeconds = clip?.startSeconds || 0;
      state.endSeconds = clip?.endSeconds || 30;
      state.currentTime = clip?.startSeconds || 0;
      state.aspectRatio = clip?.aspectRatio || "9:16";
      state.subtitlePreset = clip?.captionStyle || "hormozi";
      state.editedTranscript = clip?.transcriptExcerpt || "";
      state.isPlaying = false;
      state.exportProgress = 0;
      state.isExporting = false;
    },
    setTrimRange(state, action) {
      const { start, end } = action.payload;
      if (start !== undefined) state.startSeconds = start;
      if (end !== undefined) state.endSeconds = end;
      if (state.currentTime < state.startSeconds) state.currentTime = state.startSeconds;
      if (state.currentTime > state.endSeconds) state.currentTime = state.endSeconds;
    },
    setCurrentTime(state, action) {
      state.currentTime = action.payload;
    },
    setIsPlaying(state, action) {
      state.isPlaying = action.payload;
    },
    togglePlaying(state) {
      state.isPlaying = !state.isPlaying;
    },
    setAspectRatio(state, action) {
      state.aspectRatio = action.payload;
    },
    setSubtitlePreset(state, action) {
      state.subtitlePreset = action.payload;
    },
    setFontSize(state, action) {
      state.fontSize = action.payload;
    },
    setTextColor(state, action) {
      state.textColor = action.payload;
    },
    setEditedTranscript(state, action) {
      state.editedTranscript = action.payload;
    },
    setVolume(state, action) {
      state.volume = action.payload;
      state.isMuted = action.payload === 0;
    },
    toggleMute(state) {
      state.isMuted = !state.isMuted;
    },
    setExportConfig(state, action) {
      const { resolution, format, burnSubtitles } = action.payload;
      if (resolution) state.exportResolution = resolution;
      if (format) state.exportFormat = format;
      if (burnSubtitles !== undefined) state.burnSubtitles = burnSubtitles;
    },
    setIsExporting(state, action) {
      state.isExporting = action.payload;
    },
    setExportProgress(state, action) {
      state.exportProgress = action.payload;
    },
  },
});

export const {
  loadClipIntoEditor,
  setTrimRange,
  setCurrentTime,
  setIsPlaying,
  togglePlaying,
  setAspectRatio,
  setSubtitlePreset,
  setFontSize,
  setTextColor,
  setEditedTranscript,
  setVolume,
  toggleMute,
  setExportConfig,
  setIsExporting,
  setExportProgress,
} = editorSlice.actions;

export default editorSlice.reducer;
