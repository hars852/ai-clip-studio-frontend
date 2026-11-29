import { Spinner } from "../../ui/Spinner";
import { Skeleton } from "../../ui/Skeleton";

export interface LoadingStateProps {
  variant?: "spinner" | "cards";
  label?: string;
  count?: number;
}

export function LoadingState({
  variant = "spinner",
  label = "Loading studio resources...",
  count = 3,
}: LoadingStateProps) {
  if (variant === "cards") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3"
          >
            <Skeleton className="aspect-video w-full" />
            <Skeleton variant="text" className="w-3/4" />
            <Skeleton variant="text" className="w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">
      <Spinner variant="brand" label={label} />
    </div>
  );
}

export default LoadingState;
