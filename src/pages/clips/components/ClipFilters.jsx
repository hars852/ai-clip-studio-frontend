import { Flame, RotateCcw } from "lucide-react";
import { SearchBar } from "../../../components/shared/SearchBar";
import { Button, Card, Select } from "../../../components/ui";

const CATEGORIES = ["All", "Business", "Leadership", "Mindset", "Technology", "Productivity"];

const SORT_OPTIONS = [
  { label: "Highest Viral Score", value: "score_desc" },
  { label: "Lowest Viral Score", value: "score_asc" },
  { label: "Longest Duration", value: "duration" },
  { label: "Recently Generated", value: "newest" },
];

export default function ClipFilters({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  minScore,
  onMinScoreChange,
  sortBy,
  onSortByChange,
  onReset,
}) {
  return (
    <Card padding="sm" className="space-y-4">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <SearchBar
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="Search clips by hook or title..."
          className="w-full md:max-w-sm"
        />

        <div className="flex items-center gap-3">
          <div className="w-48">
            <Select
              size="sm"
              aria-label="Sort clips by"
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
              options={SORT_OPTIONS}
            />
          </div>

          <Button
            variant="secondary"
            size="sm"
            iconOnly
            icon={RotateCcw}
            aria-label="Reset filters"
            onClick={onReset}
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              size="sm"
              variant={
                selectedCategory.toLowerCase() === cat.toLowerCase()
                  ? "primary"
                  : "secondary"
              }
              onClick={() => onCategoryChange(cat)}
              className="rounded-full"
            >
              {cat}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-300">
          <span className="flex items-center gap-1 text-slate-400">
            <Flame className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
            Min Score: <strong className="text-white font-mono">{minScore}</strong>
          </span>
          <input
            type="range"
            min="0"
            max="95"
            step="5"
            aria-label="Minimum viral score"
            value={minScore}
            onChange={(e) => onMinScoreChange(Number(e.target.value))}
            className="accent-purple-500 w-24 h-1.5 bg-slate-950 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </Card>
  );
}
