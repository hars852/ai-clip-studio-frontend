import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, Plus, Film } from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { 
  selectFilteredClips, 
  selectClipFilters,
  selectSelectedProject
} from "../../redux/selectors";
import { 
  fetchClips, 
  setSearchQuery, 
  setSelectedCategory, 
  setMinScore, 
  setSortBy, 
  resetFilters,
  deleteClipAction
} from "../../redux/slices/clipSlice";
import { loadClipIntoEditor } from "../../redux/slices/editorSlice";
import { openUploadModal } from "../../redux/slices/uiSlice";
import ClipCard from "./components/ClipCard";
import ClipFilters from "./components/ClipFilters";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/common/Button";
import toast from "react-hot-toast";

export default function Clips() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const clips = useAppSelector(selectFilteredClips);
  const filters = useAppSelector(selectClipFilters);
  const selectedProject = useAppSelector(selectSelectedProject);

  useEffect(() => {
    dispatch(fetchClips());
  }, [dispatch]);

  const handleEditClip = (clip) => {
    dispatch(loadClipIntoEditor(clip));
    navigate("/editor");
  };

  const handleExportClip = (clip) => {
    dispatch(loadClipIntoEditor(clip));
    navigate("/editor?export=true");
  };

  const handleDeleteClip = async (id) => {
    if (confirm("Delete this candidate clip?")) {
      await dispatch(deleteClipAction(id));
      toast.success("Clip removed");
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400">
              AI Highlights
            </span>
            {selectedProject && (
              <span className="text-xs text-slate-400 font-mono">
                Project: {selectedProject.title}
              </span>
            )}
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
            AI Generated Short Clips
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Ranked by viral retention potential, hook strength, and completeness
          </p>
        </div>

        <Button
          onClick={() => dispatch(openUploadModal())}
          icon={Plus}
          size="md"
        >
          New Video Upload
        </Button>
      </div>

      {/* Filter Controls */}
      <ClipFilters
        searchQuery={filters.searchQuery}
        onSearchChange={(val) => dispatch(setSearchQuery(val))}
        selectedCategory={filters.selectedCategory}
        onCategoryChange={(val) => dispatch(setSelectedCategory(val))}
        minScore={filters.minScore}
        onMinScoreChange={(val) => dispatch(setMinScore(val))}
        sortBy={filters.sortBy}
        onSortByChange={(val) => dispatch(setSortBy(val))}
        onReset={() => dispatch(resetFilters())}
      />

      {/* Clips Display Grid */}
      {clips.length === 0 ? (
        <EmptyState
          icon={Sparkles}
          title="No clips match your filters"
          description="Try relaxing your search terms or lowering the minimum viral score filter."
          actionLabel="Reset All Filters"
          onAction={() => dispatch(resetFilters())}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clips.map((clip) => (
            <ClipCard
              key={clip.id}
              clip={clip}
              onEdit={handleEditClip}
              onExport={handleExportClip}
              onDelete={handleDeleteClip}
            />
          ))}
        </div>
      )}
    </div>
  );
}
