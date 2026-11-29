import { useId } from "react";
import { cn } from "../../../utils/cn";

export interface RadioOption {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  label?: string;
  name?: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  orientation?: "vertical" | "horizontal";
  error?: string;
  className?: string;
}

export function RadioGroup({
  label,
  name,
  options,
  value,
  onChange,
  orientation = "vertical",
  error,
  className,
}: RadioGroupProps) {
  const generatedName = useId();
  const groupName = name || generatedName;

  return (
    <fieldset className={cn("space-y-2", className)}>
      {label && (
        <legend className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
          {label}
        </legend>
      )}
      <div
        className={cn(
          "flex gap-3",
          orientation === "vertical" ? "flex-col" : "flex-row flex-wrap"
        )}
      >
        {options.map((opt) => {
          const isSelected = value === opt.value;
          return (
            <label
              key={opt.value}
              className={cn(
                "flex items-start gap-2.5 p-3 rounded-xl border transition-all select-none",
                isSelected
                  ? "bg-purple-600/15 border-purple-500 text-white"
                  : "bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700",
                opt.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              )}
            >
              <input
                type="radio"
                name={groupName}
                value={opt.value}
                checked={isSelected}
                disabled={opt.disabled}
                onChange={() => onChange(opt.value)}
                className="sr-only"
              />
              <span
                className={cn(
                  "mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors",
                  isSelected ? "border-purple-400" : "border-slate-600"
                )}
              >
                {isSelected && <span className="w-2 h-2 rounded-full bg-purple-400" />}
              </span>
              <span className="flex flex-col">
                <span className="text-xs font-bold">{opt.label}</span>
                {opt.description && (
                  <span className="text-[11px] text-slate-400 mt-0.5">{opt.description}</span>
                )}
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p className="text-xs text-rose-400 font-medium" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export default RadioGroup;
