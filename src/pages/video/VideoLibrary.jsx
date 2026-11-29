import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Filter } from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { selectVideos } from "../../redux/selectors";
import { fetchVideos, setSelectedVideo, deleteVideoAction } from "../../redux/slices/videoSlice";
import { openUploadModal } from "../../redux/slices/uiSlice";
import VideoGrid from "./components/VideoGrid";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import toast from "react-hot-toast";

export default function VideoLibrary() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const videos = useAppSelector(selectVideos);
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchVideos());
  }, [dispatch]);

  const filteredVideos = videos.filter((v) =>
    v.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelectVideo = (video) => {
    dispatch(setSelectedVideo(video));
    navigate("/clips");
  };

  const handleDeleteVideo = async (id) => {
    if (confirm("Are you sure you want to remove this video and its clips?")) {
      await dispatch(deleteVideoAction(id));
      toast.success("Video deleted successfully");
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            My Video Library
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage long-form source videos, check transcription state, and view generated clips
          </p>
        </div>
        <Button
          onClick={() => dispatch(openUploadModal())}
          icon={Plus}
          size="md"
        >
          Upload Video
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="w-full sm:max-w-xs">
          <Input
            placeholder="Search videos by title..."
            leftIcon={Search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Video Grid */}
      <VideoGrid
        videos={filteredVideos}
        onSelectVideo={handleSelectVideo}
        onDeleteVideo={handleDeleteVideo}
        onOpenUpload={() => dispatch(openUploadModal())}
      />
    </div>
  );
}
