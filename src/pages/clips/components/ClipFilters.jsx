import React from "react";
import { Search, Flame, Filter, RotateCcw } from "lucide-react";
import Input from "../../../components/common/Input";

const CATEGORIES = ["All", "Business", "Leadership", "Mindset", "Technology", "Productivity"];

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
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 space-y-4">
      {/* Top Filter Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="w-full md:max-w-sm">
          <Input
            placeholder="Search clips by hook or title..."
            leftIcon={Search}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* Sort and Score Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span className="text-slate-400">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500 cursor-pointer"
            >
              <option value="score_desc">Highest Viral Score</option>
              <option value="score_asc">Lowest Viral Score</option>
              <option value="duration">Longest Duration</option>
              <option value="newest">Recently Generated</option>
            </select>
          </div>

          <button
            onClick={onReset}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            title="Reset Filters"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Pills & Min Score Range Slider */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                selectedCategory.toLowerCase() === cat.toLowerCase()
                  ? "bg-purple-600 text-white shadow-sm shadow-purple-600/30"
                  : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Min Score Slider */}
        <div className="flex items-center gap-3 text-xs text-slate-300">
          <span className="flex items-center gap-1 text-slate-400">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            Min Score: <strong className="text-white font-mono">{minScore}</strong>
          </span>
          <input
            type="range"
            min="0"
            max="95"
            step="5"
            value={minScore}
            onChange={(e) => onMinScoreChange(Number(e.target.value))}
            className="accent-purple-500 w-24 h-1.5 bg-slate-950 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
