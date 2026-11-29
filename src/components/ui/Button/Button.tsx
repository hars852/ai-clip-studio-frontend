import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2, type LucideIcon } from "lucide-react";
import { cn } from "../../../utils/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "link";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  active?: boolean;
  fullWidth?: boolean;
  iconOnly?: boolean;
  icon?: LucideIcon;
  rightIcon?: LucideIcon;
  children?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-500 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-600/25 hover:shadow-purple-600/40 focus-visible:ring-purple-500 border border-transparent",
  secondary:
    "bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700/80 focus-visible:ring-slate-500",
  outline:
    "border border-purple-500/40 hover:border-purple-400 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 hover:text-white focus-visible:ring-purple-500",
  ghost:
    "bg-transparent hover:bg-slate-800/70 text-slate-300 hover:text-white border border-transparent focus-visible:ring-slate-600",
  destructive:
    "bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/20 border border-transparent focus-visible:ring-rose-500",
  link:
    "bg-transparent text-purple-400 hover:text-purple-300 underline-offset-4 hover:underline border border-transparent focus-visible:ring-purple-500 px-0 py-0",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs gap-1.5",
  md: "px-4 py-2.5 text-sm gap-2",
  lg: "px-6 py-3 text-base gap-2.5",
};

const iconOnlySizes: Record<ButtonSize, string> = {
  sm: "p-1.5",
  md: "p-2.5",
  lg: "p-3",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      loading = false,
      disabled = false,
      active = false,
      fullWidth = false,
      iconOnly = false,
      icon: LeftIcon,
      rightIcon: RightIcon,
      className,
      type = "button",
      ...props
    },
    ref
  ) => {
    const iconSize = size === "sm" ? "w-3.5 h-3.5" : size === "lg" ? "w-5 h-5" : "w-4 h-4";

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        aria-pressed={active || undefined}
        className={cn(
          "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98] cursor-pointer",
          variantClasses[variant],
          variant !== "link" && (iconOnly ? iconOnlySizes[size] : sizeClasses[size]),
          active && "ring-2 ring-purple-400/70 bg-purple-600/25",
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {loading ? (
          <Loader2 className={cn(iconSize, "animate-spin shrink-0")} aria-hidden="true" />
        ) : LeftIcon ? (
          <LeftIcon className={cn(iconSize, "shrink-0")} aria-hidden="true" />
        ) : null}
        {!iconOnly && children && <span>{children}</span>}
        {!loading && RightIcon && !iconOnly && (
          <RightIcon className={cn(iconSize, "shrink-0")} aria-hidden="true" />
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
