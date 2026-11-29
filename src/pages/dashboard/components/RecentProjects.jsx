import React from "react";
import ProjectCard from "./ProjectCard";
import EmptyState from "../../../components/common/EmptyState";
import { Film, Plus } from "lucide-react";

export default function RecentProjects({ projects, onSelectProject, onOpenUpload }) {
  if (!projects || projects.length === 0) {
    return (
      <EmptyState
        icon={Film}
        title="No video projects yet"
        description="Upload your first long-form video to start extracting high-hook viral clips."
        actionLabel="Upload Video"
        actionIcon={Plus}
        onAction={onOpenUpload}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((proj) => (
        <ProjectCard
          key={proj.id}
          project={proj}
          onClick={() => onSelectProject(proj)}
        />
      ))}
    </div>
  );
}
