import apiClient from "./api";
import { DEMO_CLIPS } from "../data/demoClips";

export const clipService = {
  async getClips(filter = {}) {
    try {
      const res = await apiClient.get("/clips", { params: filter });
      return res.data || res;
    } catch (err) {
      if (filter.videoId) {
        return DEMO_CLIPS.filter((c) => c.videoId === filter.videoId);
      }
      return DEMO_CLIPS;
    }
  },

  async getClipById(id) {
    try {
      const res = await apiClient.get(`/clips/${id}`);
      return res.data || res;
    } catch (err) {
      const clip = DEMO_CLIPS.find((c) => c.id === id);
      return clip || DEMO_CLIPS[0];
    }
  },

  async updateClip(id, updates) {
    try {
      const res = await apiClient.patch(`/clips/${id}`, updates);
      return res.data || res;
    } catch (err) {
      return { id, ...updates };
    }
  },

  async exportClip(id, exportSettings) {
    try {
      const res = await apiClient.post(`/clips/${id}/render`, exportSettings);
      return res.data || res;
    } catch (err) {
      return {
        jobId: "render_job_" + Date.now(),
        status: "queued",
        clipId: id,
        downloadUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      };
    }
  },

  async deleteClip(id) {
    try {
      return await apiClient.delete(`/clips/${id}`);
    } catch (err) {
      return { success: true, id };
    }
  }
};
