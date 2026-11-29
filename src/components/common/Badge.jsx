import React from "react";

export default function Badge({
  children,
  variant = "purple",
  size = "sm",
  icon: Icon,
  className = "",
}) {
  const variantStyles = {
    purple: "bg-purple-500/10 border-purple-500/30 text-purple-300",
    success: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
    warning: "bg-amber-500/10 border-amber-500/30 text-amber-300",
    danger: "bg-rose-500/10 border-rose-500/30 text-rose-400",
    neutral: "bg-slate-800 border-slate-700 text-slate-300",
    blue: "bg-blue-500/10 border-blue-500/30 text-blue-400",
  };

  const sizeStyles = {
    xs: "text-[10px] px-1.5 py-0.5 gap-1",
    sm: "text-xs px-2.5 py-1 gap-1.5",
    md: "text-sm px-3 py-1.5 gap-2",
  };

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full border ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {Icon && <Icon className="w-3 h-3 shrink-0" />}
      <span>{children}</span>
    </span>
  );
}
