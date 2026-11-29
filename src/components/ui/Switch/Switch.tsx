import { useId } from "react";
import { cn } from "../../../utils/cn";

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function Switch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  size = "md",
  className,
}: SwitchProps) {
  const id = useId();
  const trackSize = size === "sm" ? "w-8 h-4" : "w-10 h-5";
  const thumbSize = size === "sm" ? "w-3 h-3" : "w-4 h-4";
  const translate = size === "sm" ? "translate-x-4" : "translate-x-5";

  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      {(label || description) && (
        <label
          htmlFor={id}
          className={cn(
            "flex flex-col",
            disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          )}
        >
          {label && <span className="text-xs font-semibold text-slate-200">{label}</span>}
          {description && <span className="text-[11px] text-slate-400">{description}</span>}
        </label>
      )}
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          "relative inline-flex shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
          trackSize,
          checked ? "bg-purple-600" : "bg-slate-700",
          disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
        )}
      >
        <span
          className={cn(
            "inline-block rounded-full bg-white shadow transform transition-transform duration-200",
            thumbSize,
            checked ? translate : "translate-x-0"
          )}
        />
      </button>
    </div>
  );
}

export default Switch;
