import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { videoService } from "../../services/videoService";

export const fetchVideos = createAsyncThunk(
  "video/fetchVideos",
  async (_, { rejectWithValue }) => {
    try {
      return await videoService.getVideos();
    } catch (err) {
      return rejectWithValue(err.message || "Failed to load videos");
    }
  }
);

export const uploadVideoAction = createAsyncThunk(
  "video/uploadVideo",
  async ({ formData, onProgress }, { rejectWithValue }) => {
    try {
      return await videoService.uploadVideo(formData, onProgress);
    } catch (err) {
      return rejectWithValue(err.message || "Failed to upload video");
    }
  }
);

export const deleteVideoAction = createAsyncThunk(
  "video/deleteVideo",
  async (id, { rejectWithValue }) => {
    try {
      await videoService.deleteVideo(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to delete video");
    }
  }
);

const videoSlice = createSlice({
  name: "video",
  initialState: {
    videos: [],
    selectedVideo: null,
    uploadProgress: 0,
    isUploading: false,
    loading: false,
    error: null,
  },
  reducers: {
    setSelectedVideo(state, action) {
      state.selectedVideo = action.payload;
    },
    setUploadProgress(state, action) {
      state.uploadProgress = action.payload;
    },
    resetUploadProgress(state) {
      state.uploadProgress = 0;
      state.isUploading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Videos
      .addCase(fetchVideos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVideos.fulfilled, (state, action) => {
        state.loading = false;
        state.videos = action.payload;
        if (!state.selectedVideo && action.payload.length > 0) {
          state.selectedVideo = action.payload[0];
        }
      })
      .addCase(fetchVideos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Upload Video
      .addCase(uploadVideoAction.pending, (state) => {
        state.isUploading = true;
        state.error = null;
      })
      .addCase(uploadVideoAction.fulfilled, (state, action) => {
        state.isUploading = false;
        state.uploadProgress = 100;
        state.videos.unshift(action.payload);
        state.selectedVideo = action.payload;
      })
      .addCase(uploadVideoAction.rejected, (state, action) => {
        state.isUploading = false;
        state.error = action.payload;
      })
      // Delete Video
      .addCase(deleteVideoAction.fulfilled, (state, action) => {
        state.videos = state.videos.filter((v) => v.id !== action.payload);
        if (state.selectedVideo?.id === action.payload) {
          state.selectedVideo = state.videos[0] || null;
        }
      });
  },
});

export const { setSelectedVideo, setUploadProgress, resetUploadProgress } = videoSlice.actions;
export default videoSlice.reducer;
