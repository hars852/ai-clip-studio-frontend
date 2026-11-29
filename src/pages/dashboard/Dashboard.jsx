import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Sparkles, ArrowRight, Flame } from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { 
  selectProjects, 
  selectVideos, 
  selectClips, 
  selectUser 
} from "../../redux/selectors";
import { fetchProjects, setSelectedProject } from "../../redux/slices/projectSlice";
import { fetchVideos } from "../../redux/slices/videoSlice";
import { fetchClips } from "../../redux/slices/clipSlice";
import { openUploadModal } from "../../redux/slices/uiSlice";
import StatsCards from "./components/StatsCards";
import RecentProjects from "./components/RecentProjects";
import Button from "../../components/common/Button";

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const user = useAppSelector(selectUser);
  const projects = useAppSelector(selectProjects);
  const videos = useAppSelector(selectVideos);
  const clips = useAppSelector(selectClips);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchVideos());
    dispatch(fetchClips());
  }, [dispatch]);

  const handleSelectProject = (project) => {
    dispatch(setSelectedProject(project));
    navigate("/clips");
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-200">
      {/* Welcome Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-950/60 via-indigo-950/40 to-slate-900 border border-purple-800/40 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden shadow-2xl">
        <div className="absolute right-0 top-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            AI Clip Engine Ready
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Welcome back, {user?.name?.split(" ")[0] || "Creator"}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Ready to turn your videos into viral shorts? Upload an MP4 to generate 9:16 vertical clips with automated animated captions.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <Button
            onClick={() => dispatch(openUploadModal())}
            icon={Plus}
            size="md"
            className="w-full sm:w-auto"
          >
            Upload New Video
          </Button>
          <Button
            onClick={() => navigate("/clips")}
            variant="secondary"
            size="md"
            icon={ArrowRight}
            className="w-full sm:w-auto"
          >
            Browse Clips
          </Button>
        </div>
      </div>

      {/* Stats Cards Section */}
      <StatsCards
        totalVideos={videos.length || projects.length}
        totalClips={clips.length}
        remainingMinutes={user?.credits ?? 85}
        avgProcessingTime="1.8 min"
      />

      {/* Recent Projects Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">
              Recent Video Projects
            </h2>
            <p className="text-xs text-slate-400">
              Select a project to review candidate clips, edit subtitles, and export
            </p>
          </div>
          <Button
            onClick={() => dispatch(openUploadModal())}
            variant="outline"
            size="sm"
            icon={Plus}
          >
            Import Video
          </Button>
        </div>

        <RecentProjects
          projects={projects}
          onSelectProject={handleSelectProject}
          onOpenUpload={() => dispatch(openUploadModal())}
        />
      </div>
    </div>
  );
}
