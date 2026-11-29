import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Sparkles, ArrowRight } from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import {
  selectProjects,
  selectVideos,
  selectClips,
  selectUser,
} from "../../redux/selectors";
import { fetchProjects, setSelectedProject } from "../../redux/slices/projectSlice";
import { fetchVideos } from "../../redux/slices/videoSlice";
import { fetchClips } from "../../redux/slices/clipSlice";
import { openUploadModal } from "../../redux/slices/uiSlice";
import StatsCards from "./components/StatsCards";
import RecentProjects from "./components/RecentProjects";
import { Button, Card, Badge } from "../../components/ui";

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
    <div className="max-w-7xl mx-auto space-y-8">
      <Card
        variant="gradient"
        padding="lg"
        className="rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative"
      >
        <div className="absolute right-0 top-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-2 max-w-xl">
          <Badge variant="primary" size="sm" icon={Sparkles}>
            AI Clip Engine Ready
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Welcome back, {user?.name?.split(" ")[0] || "Creator"}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Ready to turn your videos into viral shorts? Upload an MP4 to generate 9:16
            vertical clips with automated animated captions.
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
            rightIcon={ArrowRight}
            className="w-full sm:w-auto"
          >
            Browse Clips
          </Button>
        </div>
      </Card>

      <StatsCards
        totalVideos={videos.length || projects.length}
        totalClips={clips.length}
        remainingMinutes={user?.credits ?? 85}
        avgProcessingTime="1.8 min"
      />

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
