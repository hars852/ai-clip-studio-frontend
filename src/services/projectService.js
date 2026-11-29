import apiClient from "./api";
import { DEMO_VIDEOS } from "../data/demoVideos";

export const projectService = {
  async getProjects() {
    try {
      const res = await apiClient.get("/projects");
      return res.data || res;
    } catch (err) {
      return DEMO_VIDEOS.map((v) => ({
        id: "proj_" + v.id.replace("vid_", ""),
        title: v.title,
        status: v.status,
        duration: v.duration,
        clipsCount: v.clipsCount,
        thumbnail: v.thumbnail,
        createdAt: v.createdAt,
      }));
    }
  },

  async getProjectById(id) {
    try {
      const res = await apiClient.get(`/projects/${id}`);
      return res.data || res;
    } catch (err) {
      return {
        id,
        title: "Y Combinator Podcast - Scaling to $10M ARR",
        status: "ready",
        duration: "42:15",
        clipsCount: 5,
        thumbnail: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&auto=format&fit=crop&q=80",
        createdAt: "2 hours ago",
      };
    }
  },

  async getProcessingStatus(jobId) {
    try {
      const res = await apiClient.get(`/jobs/${jobId}`);
      return res.data || res;
    } catch (err) {
      return {
        jobId,
        stage: "transcription",
        progress: 68,
        status: "processing",
        message: "Generating word-level transcript using Faster-Whisper",
      };
    }
  }
};
