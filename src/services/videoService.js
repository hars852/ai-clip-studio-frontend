import apiClient from "./api";
import { DEMO_VIDEOS } from "../data/demoVideos";

export const videoService = {
  async getVideos() {
    try {
      const res = await apiClient.get("/videos");
      return res.data || res;
    } catch (err) {
      return DEMO_VIDEOS;
    }
  },

  async getVideoById(id) {
    try {
      const res = await apiClient.get(`/videos/${id}`);
      return res.data || res;
    } catch (err) {
      const found = DEMO_VIDEOS.find((v) => v.id === id);
      return found || DEMO_VIDEOS[0];
    }
  },

  async uploadVideo(formData, onProgress) {
    try {
      const res = await apiClient.post("/uploads", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (progressEvent) => {
          if (onProgress && progressEvent.total) {
            const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            onProgress(percent);
          }
        },
      });
      return res.data || res;
    } catch (err) {
      // Return simulated upload payload for development
      return {
        id: "vid_" + Date.now().toString().slice(-4),
        title: formData.get ? (formData.get("title") || "New Video Upload") : "New Video Upload",
        duration: "24:15",
        durationSeconds: 1455,
        resolution: "1920x1080",
        fps: 30,
        size: "240 MB",
        createdAt: new Date().toISOString(),
        status: "processing",
        thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&auto=format&fit=crop&q=80",
        clipsCount: 0,
        sourceUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      };
    }
  },

  async deleteVideo(id) {
    try {
      return await apiClient.delete(`/videos/${id}`);
    } catch (err) {
      return { success: true, id };
    }
  }
};
