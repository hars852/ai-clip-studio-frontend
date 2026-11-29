import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { clipService } from "../../services/clipService";

export const fetchClips = createAsyncThunk(
  "clip/fetchClips",
  async (filter, { rejectWithValue }) => {
    try {
      return await clipService.getClips(filter);
    } catch (err) {
      return rejectWithValue(err.message || "Failed to load clips");
    }
  }
);

export const updateClipAction = createAsyncThunk(
  "clip/updateClipAction",
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      return await clipService.updateClip(id, updates);
    } catch (err) {
      return rejectWithValue(err.message || "Failed to update clip");
    }
  }
);

export const deleteClipAction = createAsyncThunk(
  "clip/deleteClipAction",
  async (id, { rejectWithValue }) => {
    try {
      await clipService.deleteClip(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to delete clip");
    }
  }
);

const clipSlice = createSlice({
  name: "clip",
  initialState: {
    clips: [],
    selectedClip: null,
    searchQuery: "",
    selectedCategory: "All",
    minScore: 0,
    sortBy: "score_desc", // 'score_desc' | 'score_asc' | 'duration' | 'newest'
    loading: false,
    error: null,
  },
  reducers: {
    setSelectedClip(state, action) {
      state.selectedClip = action.payload;
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setSelectedCategory(state, action) {
      state.selectedCategory = action.payload;
    },
    setMinScore(state, action) {
      state.minScore = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    resetFilters(state) {
      state.searchQuery = "";
      state.selectedCategory = "All";
      state.minScore = 0;
      state.sortBy = "score_desc";
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Clips
      .addCase(fetchClips.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClips.fulfilled, (state, action) => {
        state.loading = false;
        state.clips = action.payload;
        if (!state.selectedClip && action.payload.length > 0) {
          state.selectedClip = action.payload[0];
        }
      })
      .addCase(fetchClips.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update Clip
      .addCase(updateClipAction.fulfilled, (state, action) => {
        const index = state.clips.findIndex((c) => c.id === action.payload.id);
        if (index !== -1) {
          state.clips[index] = { ...state.clips[index], ...action.payload };
        }
        if (state.selectedClip?.id === action.payload.id) {
          state.selectedClip = { ...state.selectedClip, ...action.payload };
        }
      })
      // Delete Clip
      .addCase(deleteClipAction.fulfilled, (state, action) => {
        state.clips = state.clips.filter((c) => c.id !== action.payload);
        if (state.selectedClip?.id === action.payload) {
          state.selectedClip = state.clips[0] || null;
        }
      });
  },
});

export const {
  setSelectedClip,
  setSearchQuery,
  setSelectedCategory,
  setMinScore,
  setSortBy,
  resetFilters,
} = clipSlice.actions;

export default clipSlice.reducer;
