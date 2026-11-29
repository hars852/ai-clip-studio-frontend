import { createSelector } from "@reduxjs/toolkit";

export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;

export const selectVideos = (state) => state.video.videos;
export const selectSelectedVideo = (state) => state.video.selectedVideo;
export const selectUploadProgress = (state) => state.video.uploadProgress;
export const selectIsUploading = (state) => state.video.isUploading;

export const selectClips = (state) => state.clip.clips;
export const selectSelectedClip = (state) => state.clip.selectedClip;
export const selectClipFilters = (state) => ({
  searchQuery: state.clip.searchQuery,
  selectedCategory: state.clip.selectedCategory,
  minScore: state.clip.minScore,
  sortBy: state.clip.sortBy,
});

export const selectFilteredClips = createSelector(
  [selectClips, selectClipFilters],
  (clips, { searchQuery, selectedCategory, minScore, sortBy }) => {
    return clips
      .filter((clip) => {
        const matchesSearch =
          !searchQuery ||
          clip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          clip.hook?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          clip.reason?.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory =
          selectedCategory === "All" || clip.category?.toLowerCase() === selectedCategory.toLowerCase();

        const matchesScore = (clip.score || 0) >= minScore;

        return matchesSearch && matchesCategory && matchesScore;
      })
      .sort((a, b) => {
        if (sortBy === "score_desc") return (b.score || 0) - (a.score || 0);
        if (sortBy === "score_asc") return (a.score || 0) - (b.score || 0);
        if (sortBy === "duration") return (b.endSeconds - b.startSeconds) - (a.endSeconds - a.startSeconds);
        if (sortBy === "newest") return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        return 0;
      });
  }
);

export const selectEditor = (state) => state.editor;
export const selectProjects = (state) => state.project.projects;
export const selectSelectedProject = (state) => state.project.selectedProject;
export const selectUi = (state) => state.ui;
