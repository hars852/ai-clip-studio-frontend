import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../../utils/cn";

export type CardVariant = "default" | "elevated" | "interactive" | "gradient";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: "none" | "sm" | "md" | "lg";
  children: ReactNode;
}

const variantClasses: Record<CardVariant, string> = {
  default: "bg-slate-900/70 border border-slate-800/80",
  elevated: "bg-slate-900 border border-slate-800 shadow-xl shadow-black/40",
  interactive:
    "bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-purple-500/40 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-black/30 cursor-pointer",
  gradient:
    "bg-gradient-to-br from-purple-950/60 via-indigo-950/40 to-slate-900 border border-purple-800/40 shadow-2xl",
};

const paddingClasses = {
  none: "",
  sm: "p-4",
  md: "p-5",
  lg: "p-6 sm:p-8",
};

export function Card({
  variant = "default",
  padding = "md",
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn("rounded-2xl overflow-hidden", variantClasses[variant], paddingClasses[padding], className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("flex items-start justify-between gap-4 mb-4", className)}>{children}</div>;
}

export function CardTitle({ className, children }: { className?: string; children: ReactNode }) {
  return <h3 className={cn("text-sm font-bold text-white tracking-tight", className)}>{children}</h3>;
}

export function CardDescription({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cn("text-xs text-slate-400 mt-1", className)}>{children}</p>;
}

export function CardContent({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("space-y-3", className)}>{children}</div>;
}

export function CardFooter({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("pt-3 mt-4 border-t border-slate-800/80 flex items-center justify-between gap-2", className)}>
      {children}
    </div>
  );
}

export default Card;
