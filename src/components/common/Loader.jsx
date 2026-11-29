import React from "react";
import { Loader2, Sparkles } from "lucide-react";

export default function Loader({ text = "Loading...", fullScreen = false }) {
  const content = (
    <div className="flex flex-col items-center justify-center p-8 space-y-3">
      <div className="relative">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-600/30">
          <Sparkles className="w-6 h-6 text-white animate-pulse" />
        </div>
        <div className="absolute -inset-1 border-2 border-purple-500/40 rounded-2xl animate-spin border-t-transparent" />
      </div>
      <p className="text-sm font-medium text-slate-300 animate-pulse">{text}</p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm">
        {content}
      </div>
    );
  }

  return content;
}
