import React from "react";
import VideoCard from "./VideoCard";
import EmptyState from "../../../components/common/EmptyState";
import { Film, Upload } from "lucide-react";

export default function VideoGrid({ videos, onSelectVideo, onDeleteVideo, onOpenUpload }) {
  if (!videos || videos.length === 0) {
    return (
      <EmptyState
        icon={Film}
        title="Your video library is empty"
        description="Upload an MP4 or MOV video to begin processing candidate clips."
        actionLabel="Upload Video"
        actionIcon={Upload}
        onAction={onOpenUpload}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {videos.map((vid) => (
        <VideoCard
          key={vid.id}
          video={vid}
          onSelect={onSelectVideo}
          onDelete={onDeleteVideo}
        />
      ))}
    </div>
  );
}
