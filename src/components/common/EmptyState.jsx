import React from "react";
import Button from "./Button";

export default function EmptyState({
  icon: Icon,
  title = "No items found",
  description = "Get started by creating your first item.",
  actionLabel,
  onAction,
  actionIcon,
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-slate-800 rounded-3xl bg-slate-900/20 max-w-lg mx-auto">
      {Icon && (
        <div className="w-14 h-14 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-4">
          <Icon className="w-7 h-7" />
        </div>
      )}
      <h3 className="text-base font-bold text-white">{title}</h3>
      <p className="text-xs text-slate-400 mt-1 max-w-sm">{description}</p>
      {actionLabel && onAction && (
        <Button
          onClick={onAction}
          icon={actionIcon}
          size="sm"
          className="mt-5"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
