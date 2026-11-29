import { cn } from "../../../utils/cn";

export interface SkeletonProps {
  variant?: "rect" | "circle" | "text";
  className?: string;
}

export function Skeleton({ variant = "rect", className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse bg-slate-800/80",
        variant === "circle" && "rounded-full",
        variant === "rect" && "rounded-xl",
        variant === "text" && "rounded-md h-3.5",
        className
      )}
    />
  );
}

export default Skeleton;
