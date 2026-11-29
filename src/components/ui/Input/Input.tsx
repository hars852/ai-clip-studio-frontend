import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../../utils/cn";

export type InputType = "text" | "email" | "password" | "number" | "search" | "tel";
export type InputSize = "sm" | "md" | "lg";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  type?: InputType;
  size?: InputSize;
  error?: string;
  helperText?: string;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  rightSlot?: ReactNode;
  containerClassName?: string;
}

const sizeClasses: Record<InputSize, string> = {
  sm: "py-1.5 text-xs",
  md: "py-2.5 text-sm",
  lg: "py-3 text-base",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      type = "text",
      size = "md",
      error,
      helperText,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      rightSlot,
      required,
      disabled,
      readOnly,
      className,
      containerClassName,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const messageId = `${inputId}-message`;
    const hasRight = Boolean(RightIcon || rightSlot);

    return (
      <div className={cn("w-full space-y-1.5", containerClassName)}>
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-semibold text-slate-300 uppercase tracking-wider"
          >
            {label}
            {required && (
              <span className="text-rose-400 ml-1" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <div className="relative rounded-xl">
          {LeftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <LeftIcon className="w-4 h-4" aria-hidden="true" />
            </div>
          )}

          <input
            id={inputId}
            ref={ref}
            type={type}
            required={required}
            disabled={disabled}
            readOnly={readOnly}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={error || helperText ? messageId : undefined}
            className={cn(
              "w-full rounded-xl bg-slate-950/80 border text-slate-100 placeholder-slate-500 transition-colors focus:outline-none focus:ring-2",
              error
                ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20"
                : "border-slate-800 focus:border-purple-500 focus:ring-purple-500/20",
              disabled && "opacity-50 cursor-not-allowed bg-slate-900/60",
              readOnly && "bg-slate-900/50 text-slate-300 cursor-default",
              sizeClasses[size],
              LeftIcon ? "pl-10" : "pl-3.5",
              hasRight ? "pr-10" : "pr-3.5",
              className
            )}
            {...props}
          />

          {hasRight && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400">
              {rightSlot ? rightSlot : RightIcon && <RightIcon className="w-4 h-4" aria-hidden="true" />}
            </div>
          )}
        </div>

        {error && (
          <p id={messageId} className="text-xs text-rose-400 font-medium" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={messageId} className="text-xs text-slate-500">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
