import { useState } from "react";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../../utils/cn";

export interface TabItem {
  id: string;
  label: string;
  icon?: LucideIcon;
  badge?: string | number;
  disabled?: boolean;
  content?: ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  activeTab?: string;
  defaultTab?: string;
  onChange?: (tabId: string) => void;
  variant?: "pill" | "underline";
  className?: string;
}

export function Tabs({
  items,
  activeTab,
  defaultTab,
  onChange,
  variant = "pill",
  className,
}: TabsProps) {
  const [internalTab, setInternalTab] = useState(defaultTab || items[0]?.id || "");
  const currentTab = activeTab !== undefined ? activeTab : internalTab;

  const handleSelect = (id: string, disabled?: boolean) => {
    if (disabled) return;
    if (activeTab === undefined) setInternalTab(id);
    onChange?.(id);
  };

  const activeItem = items.find((i) => i.id === currentTab);

  return (
    <div className={cn("space-y-4", className)}>
      <div
        role="tablist"
        className={cn(
          "flex flex-wrap items-center gap-1.5",
          variant === "pill"
            ? "p-1 rounded-xl bg-slate-900 border border-slate-800 w-fit"
            : "border-b border-slate-800 pb-px gap-4"
        )}
      >
        {items.map((item) => {
          const isActive = item.id === currentTab;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              disabled={item.disabled}
              onClick={() => handleSelect(item.id, item.disabled)}
              className={cn(
                "inline-flex items-center gap-2 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer",
                variant === "pill"
                  ? cn(
                      "px-3.5 py-2 rounded-lg",
                      isActive
                        ? "bg-purple-600 text-white shadow-sm shadow-purple-600/30"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                    )
                  : cn(
                      "pb-2.5 border-b-2 -mb-px",
                      isActive
                        ? "border-purple-500 text-purple-300"
                        : "border-transparent text-slate-400 hover:text-slate-200"
                    )
              )}
            >
              {Icon && <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span
                  className={cn(
                    "px-1.5 py-0.5 rounded-full text-[10px] font-bold",
                    isActive ? "bg-white/20 text-white" : "bg-slate-800 text-slate-400"
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {activeItem?.content && <div role="tabpanel">{activeItem.content}</div>}
    </div>
  );
}

export default Tabs;
