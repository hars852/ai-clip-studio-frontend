import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../../utils/cn";

export interface DropdownItem {
  id: string;
  label: string;
  icon?: LucideIcon;
  onClick?: () => void;
  danger?: boolean;
  disabled?: boolean;
  dividerBefore?: boolean;
}

export interface DropdownProps {
  trigger: ReactNode;
  header?: ReactNode;
  items: DropdownItem[];
  align?: "left" | "right";
  widthClass?: string;
  className?: string;
}

export function Dropdown({
  trigger,
  header,
  items,
  align = "right",
  widthClass = "w-52",
  className,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className={cn("relative inline-block text-left", className)}>
      <div
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="cursor-pointer"
      >
        {trigger}
      </div>

      {open && (
        <div
          role="menu"
          className={cn(
            "absolute mt-2 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl p-1.5 z-50",
            align === "right" ? "right-0" : "left-0",
            widthClass
          )}
        >
          {header && (
            <div className="px-3 py-2 border-b border-slate-800/80 mb-1">{header}</div>
          )}
          <div className="space-y-0.5">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id}>
                  {item.dividerBefore && <div className="my-1 h-px bg-slate-800/80" />}
                  <button
                    type="button"
                    role="menuitem"
                    disabled={item.disabled}
                    onClick={() => {
                      if (item.disabled) return;
                      item.onClick?.();
                      setOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer",
                      item.danger
                        ? "text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                        : "text-slate-300 hover:text-white hover:bg-slate-800"
                    )}
                  >
                    {Icon && <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                    <span>{item.label}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dropdown;
