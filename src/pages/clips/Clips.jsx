import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, Plus } from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import {
  selectFilteredClips,
  selectClipFilters,
  selectSelectedProject,
} from "../../redux/selectors";
import {
  fetchClips,
  setSearchQuery,
  setSelectedCategory,
  setMinScore,
  setSortBy,
  resetFilters,
  deleteClipAction,
} from "../../redux/slices/clipSlice";
import { loadClipIntoEditor } from "../../redux/slices/editorSlice";
import { openUploadModal } from "../../redux/slices/uiSlice";
import ClipCard from "./components/ClipCard";
import ClipFilters from "./components/ClipFilters";
import { PageHeader } from "../../components/layout/PageHeader";
import { EmptyState } from "../../components/shared/EmptyState";
import { Button, Badge, ConfirmDialog } from "../../components/ui";
import toast from "react-hot-toast";

export default function Clips() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const clips = useAppSelector(selectFilteredClips);
  const filters = useAppSelector(selectClipFilters);
  const selectedProject = useAppSelector(selectSelectedProject);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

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

  const handleConfirmDelete = async () => {
    if (!pendingDeleteId) return;
    await dispatch(deleteClipAction(pendingDeleteId));
    toast.success("Clip removed");
    setPendingDeleteId(null);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader
        title="AI Generated Short Clips"
        subtitle={
          selectedProject
            ? `Project: ${selectedProject.title}`
            : "Ranked by viral retention potential, hook strength, and completeness"
        }
        badge={
          <Badge variant="primary" size="xs">
            AI Highlights
          </Badge>
        }
        breadcrumbs={[
          { label: "Dashboard", to: "/dashboard" },
          { label: "AI Clips" },
        ]}
        actions={
          <Button onClick={() => dispatch(openUploadModal())} icon={Plus} size="md">
            New Video Upload
          </Button>
        }
      />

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
              onDelete={(id) => setPendingDeleteId(id)}
            />
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(pendingDeleteId)}
        onClose={() => setPendingDeleteId(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Candidate Clip?"
        description="This clip will be removed from the project gallery."
        confirmLabel="Delete Clip"
      />
    </div>
  );
}
