import { Loader2, Sparkles } from "lucide-react";
import { cn } from "../../../utils/cn";

export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  variant?: "ring" | "brand";
  label?: string;
  fullScreen?: boolean;
  className?: string;
}

const sizeMap = {
  sm: "w-4 h-4",
  md: "w-6 h-6",
  lg: "w-10 h-10",
};

export function Spinner({
  size = "md",
  variant = "ring",
  label,
  fullScreen = false,
  className,
}: SpinnerProps) {
  const content = (
    <div className={cn("inline-flex flex-col items-center justify-center gap-2.5", className)} role="status">
      {variant === "brand" ? (
        <div className="relative">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-600/30">
            <Sparkles className="w-6 h-6 text-white animate-pulse" aria-hidden="true" />
          </div>
          <div className="absolute -inset-1 border-2 border-purple-500/40 rounded-2xl animate-spin border-t-transparent" />
        </div>
      ) : (
        <Loader2 className={cn(sizeMap[size], "animate-spin text-purple-400")} aria-hidden="true" />
      )}
      {label ? (
        <span className="text-xs font-medium text-slate-300">{label}</span>
      ) : (
        <span className="sr-only">Loading</span>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm">
        {content}
      </div>
    );
  }

  return content;
}

export default Spinner;
