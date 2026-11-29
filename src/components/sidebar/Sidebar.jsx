import React from "react";
import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  Home, 
  Film, 
  Sparkles, 
  Sliders, 
  Cpu, 
  Settings, 
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  X
} from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { selectUi } from "../../redux/selectors";
import { toggleSidebar, setMobileSidebarOpen } from "../../redux/slices/uiSlice";
import "./sidebar.css";

const NAV_ITEMS = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/", label: "Home", icon: Home },
  { path: "/videos", label: "My Videos", icon: Film },
  { path: "/clips", label: "AI Generated Clips", icon: Sparkles },
  { path: "/editor", label: "Video Editor", icon: Sliders },
  { path: "/processing", label: "Processing History", icon: Cpu },
  { path: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const dispatch = useAppDispatch();
  const { sidebarCollapsed, mobileSidebarOpen } = useAppSelector(selectUi);

  const navContent = (
    <div className="flex flex-col h-full justify-between py-4">
      {/* Navigation Items */}
      <div className="space-y-1.5 px-3">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => dispatch(setMobileSidebarOpen(false))}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                  isActive
                    ? "bg-purple-600/15 text-purple-300 border border-purple-500/30 shadow-sm shadow-purple-500/10 font-bold"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent"
                } ${sidebarCollapsed ? "justify-center px-2" : ""}`
              }
              title={sidebarCollapsed ? item.label : undefined}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </div>

      {/* Footer Support & Collapse Trigger */}
      <div className="px-3 pt-4 border-t border-slate-800/80 space-y-2">
        <button
          onClick={() => alert("Support: For assistance, email support@aiclips.studio or check our documentation.")}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-colors ${
            sidebarCollapsed ? "justify-center px-2" : ""
          }`}
          title={sidebarCollapsed ? "Help & Support" : undefined}
        >
          <HelpCircle className="w-4 h-4 shrink-0 text-slate-500" />
          {!sidebarCollapsed && <span>Help & Support</span>}
        </button>

        {/* Desktop Collapse Toggle */}
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="hidden md:flex w-full items-center justify-center p-2 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
          title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <ChevronLeft className="w-4 h-4" />
              <span>Collapse</span>
            </div>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside
        className={`hidden md:block shrink-0 border-r border-slate-800/80 bg-slate-950/70 sidebar-transition ${
          sidebarCollapsed ? "w-16" : "w-60"
        } sticky top-[57px] h-[calc(100vh-57px)] overflow-y-auto`}
      >
        {navContent}
      </aside>

      {/* Mobile Drawer Backdrop & Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => dispatch(setMobileSidebarOpen(false))}
          />
          <div className="relative w-64 bg-slate-950 border-r border-slate-800 h-full z-10 flex flex-col">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <span className="font-bold text-sm text-white">AI Clip Studio</span>
              <button
                onClick={() => dispatch(setMobileSidebarOpen(false))}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{navContent}</div>
          </div>
        </div>
      )}
    </>
  );
}
