import { forwardRef, useId } from "react";
import type { InputHTMLAttributes } from "react";
import { Check } from "lucide-react";
import { cn } from "../../../utils/cn";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  description?: string;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, error, disabled, className, id, checked, ...props }, ref) => {
    const generatedId = useId();
    const checkboxId = id || generatedId;

    return (
      <div className={cn("flex flex-col gap-1", className)}>
        <label
          htmlFor={checkboxId}
          className={cn(
            "inline-flex items-start gap-2.5 select-none",
            disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          )}
        >
          <span className="relative flex items-center justify-center mt-0.5">
            <input
              id={checkboxId}
              ref={ref}
              type="checkbox"
              disabled={disabled}
              checked={checked}
              aria-invalid={Boolean(error) || undefined}
              className="peer sr-only"
              {...props}
            />
            <span
              className={cn(
                "w-4 h-4 rounded-md border flex items-center justify-center transition-colors",
                "bg-slate-950 border-slate-700 peer-focus-visible:ring-2 peer-focus-visible:ring-purple-500 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-slate-950",
                "peer-checked:bg-purple-600 peer-checked:border-purple-500",
                error && "border-rose-500"
              )}
            >
              <Check className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
            </span>
            {checked && (
              <Check
                className="w-3 h-3 text-white pointer-events-none absolute"
                aria-hidden="true"
              />
            )}
          </span>
          {(label || description) && (
            <span className="flex flex-col">
              {label && <span className="text-xs font-medium text-slate-200">{label}</span>}
              {description && <span className="text-[11px] text-slate-400">{description}</span>}
            </span>
          )}
        </label>
        {error && (
          <p className="text-xs text-rose-400 font-medium pl-6" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
export default Checkbox;
