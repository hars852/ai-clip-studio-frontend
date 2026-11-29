import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../../utils/cn";
import type { StatusVariant } from "../../../types/ui";

export type BadgeSize = "xs" | "sm" | "md";

export interface BadgeProps {
  children: ReactNode;
  variant?: StatusVariant;
  size?: BadgeSize;
  icon?: LucideIcon;
  dot?: boolean;
  className?: string;
}

const variantClasses: Record<StatusVariant, string> = {
  primary: "bg-purple-500/15 border-purple-500/30 text-purple-300",
  secondary: "bg-indigo-500/15 border-indigo-500/30 text-indigo-300",
  success: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
  warning: "bg-amber-500/10 border-amber-500/30 text-amber-300",
  danger: "bg-rose-500/10 border-rose-500/30 text-rose-400",
  info: "bg-blue-500/10 border-blue-500/30 text-blue-400",
  neutral: "bg-slate-800 border-slate-700 text-slate-300",
};

const dotColors: Record<StatusVariant, string> = {
  primary: "bg-purple-400",
  secondary: "bg-indigo-400",
  success: "bg-emerald-400",
  warning: "bg-amber-400",
  danger: "bg-rose-400",
  info: "bg-blue-400",
  neutral: "bg-slate-400",
};

const sizeClasses: Record<BadgeSize, string> = {
  xs: "text-[10px] px-1.5 py-0.5 gap-1",
  sm: "text-xs px-2.5 py-1 gap-1.5",
  md: "text-sm px-3 py-1.5 gap-2",
};

export function Badge({
  children,
  variant = "primary",
  size = "sm",
  icon: Icon,
  dot = false,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold rounded-full border leading-none whitespace-nowrap",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {dot && <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", dotColors[variant])} />}
      {Icon && <Icon className="w-3 h-3 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}

export default Badge;
