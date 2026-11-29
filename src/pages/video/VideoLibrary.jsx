import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { selectVideos } from "../../redux/selectors";
import {
  fetchVideos,
  setSelectedVideo,
  deleteVideoAction,
} from "../../redux/slices/videoSlice";
import { openUploadModal } from "../../redux/slices/uiSlice";
import VideoGrid from "./components/VideoGrid";
import { PageHeader } from "../../components/layout/PageHeader";
import { SearchBar } from "../../components/shared/SearchBar";
import { Button, ConfirmDialog } from "../../components/ui";
import toast from "react-hot-toast";

export default function VideoLibrary() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const videos = useAppSelector(selectVideos);
  const [search, setSearch] = useState("");
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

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

  const handleConfirmDelete = async () => {
    if (!pendingDeleteId) return;
    await dispatch(deleteVideoAction(pendingDeleteId));
    toast.success("Video deleted successfully");
    setPendingDeleteId(null);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader
        title="My Video Library"
        subtitle="Manage long-form source videos, check transcription state, and view generated clips"
        breadcrumbs={[
          { label: "Dashboard", to: "/dashboard" },
          { label: "My Videos" },
        ]}
        actions={
          <Button onClick={() => dispatch(openUploadModal())} icon={Plus} size="md">
            Upload Video
          </Button>
        }
      />

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search videos by title..."
        className="w-full sm:max-w-xs"
      />

      <VideoGrid
        videos={filteredVideos}
        onSelectVideo={handleSelectVideo}
        onDeleteVideo={(id) => setPendingDeleteId(id)}
        onOpenUpload={() => dispatch(openUploadModal())}
      />

      <ConfirmDialog
        isOpen={Boolean(pendingDeleteId)}
        onClose={() => setPendingDeleteId(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Video?"
        description="Are you sure you want to remove this source video and its generated clips?"
        confirmLabel="Delete Video"
      />
    </div>
  );
}
