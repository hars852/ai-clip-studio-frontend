import { useState } from "react";
import { cn } from "../../../utils/cn";

export type AvatarSize = "xs" | "sm" | "md" | "lg";

export interface AvatarProps {
  src?: string;
  name: string;
  size?: AvatarSize;
  status?: "online" | "offline" | "busy";
  className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
  xs: "w-6 h-6 text-[10px]",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-base",
};

const statusColors = {
  online: "bg-emerald-400",
  offline: "bg-slate-500",
  busy: "bg-amber-400",
};

export function Avatar({ src, name, size = "sm", status, className }: AvatarProps) {
  const [imgError, setImgError] = useState(false);

  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  return (
    <div className={cn("relative inline-flex shrink-0", className)}>
      {src && !imgError ? (
        <img
          src={src}
          alt={name}
          onError={() => setImgError(true)}
          className={cn(
            "rounded-xl object-cover ring-1 ring-purple-500/30 bg-slate-800",
            sizeClasses[size]
          )}
        />
      ) : (
        <div
          aria-label={name}
          className={cn(
            "rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-bold flex items-center justify-center ring-1 ring-purple-500/30",
            sizeClasses[size]
          )}
        >
          {initials || "?"}
        </div>
      )}

      {status && (
        <span
          aria-label={`Status: ${status}`}
          className={cn(
            "absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-slate-950",
            statusColors[status]
          )}
        />
      )}
    </div>
  );
}

export default Avatar;
