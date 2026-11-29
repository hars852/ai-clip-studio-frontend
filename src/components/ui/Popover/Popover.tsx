import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "../../../utils/cn";

export interface PopoverProps {
  trigger: ReactNode;
  children: ReactNode;
  align?: "left" | "right";
  widthClass?: string;
  className?: string;
}

export function Popover({
  trigger,
  children,
  align = "right",
  widthClass = "w-72",
  className,
}: PopoverProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div ref={ref} className={cn("relative inline-block", className)}>
      <div
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="cursor-pointer"
      >
        {trigger}
      </div>
      {open && (
        <div
          className={cn(
            "absolute mt-2 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl p-3 z-50 text-xs",
            align === "right" ? "right-0" : "left-0",
            widthClass
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export default Popover;
