import { cn } from "../../../utils/cn";

export type ProgressVariant = "primary" | "success" | "warning" | "danger";

export interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: ProgressVariant;
  className?: string;
}

const barColors: Record<ProgressVariant, string> = {
  primary: "bg-gradient-to-r from-purple-600 via-indigo-500 to-pink-500 shadow-sm shadow-purple-500/40",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-rose-500",
};

const heightClasses = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-3.5",
};

export function Progress({
  value,
  max = 100,
  label,
  showValue = true,
  size = "md",
  variant = "primary",
  className,
}: ProgressProps) {
  const clamped = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs font-semibold">
          {label ? <span className="text-slate-300">{label}</span> : <span />}
          {showValue && <span className="font-mono text-purple-300">{clamped}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || "Progress"}
        className={cn(
          "w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-0.5",
          heightClasses[size]
        )}
      >
        <div
          className={cn("h-full rounded-full transition-all duration-300", barColors[variant])}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

export default Progress;
