import type { ReactNode } from "react";
import { Info, CheckCircle2, AlertTriangle, XCircle, X } from "lucide-react";
import { cn } from "../../../utils/cn";

export type AlertVariant = "info" | "success" | "warning" | "error";

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  description?: string;
  children?: ReactNode;
  action?: ReactNode;
  onDismiss?: () => void;
  className?: string;
}

const variantStyles: Record<AlertVariant, string> = {
  info: "bg-blue-500/10 border-blue-500/30 text-blue-200",
  success: "bg-emerald-500/10 border-emerald-500/30 text-emerald-200",
  warning: "bg-amber-500/10 border-amber-500/30 text-amber-200",
  error: "bg-rose-500/10 border-rose-500/30 text-rose-200",
};

const iconMap = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: XCircle,
};

const iconColor = {
  info: "text-blue-400",
  success: "text-emerald-400",
  warning: "text-amber-400",
  error: "text-rose-400",
};

export function Alert({
  variant = "info",
  title,
  description,
  children,
  action,
  onDismiss,
  className,
}: AlertProps) {
  const Icon = iconMap[variant];

  return (
    <div
      role="alert"
      className={cn(
        "rounded-2xl border p-4 flex items-start justify-between gap-3",
        variantStyles[variant],
        className
      )}
    >
      <div className="flex items-start gap-3">
        <Icon className={cn("w-4 h-4 mt-0.5 shrink-0", iconColor[variant])} aria-hidden="true" />
        <div className="space-y-1 text-xs">
          {title && <div className="font-bold text-white">{title}</div>}
          {description && <p className="opacity-90 leading-relaxed">{description}</p>}
          {children}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {action}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss alert"
            className="p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

export default Alert;
