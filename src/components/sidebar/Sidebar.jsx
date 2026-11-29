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
  X,
} from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { selectUi } from "../../redux/selectors";
import { toggleSidebar, setMobileSidebarOpen } from "../../redux/slices/uiSlice";
import { Button, Separator } from "../ui";
import toast from "react-hot-toast";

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
      <nav aria-label="Main navigation" className="space-y-1.5 px-3">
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
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="px-3 pt-4 space-y-2">
        <Separator />
        <Button
          variant="ghost"
          size="sm"
          fullWidth
          icon={HelpCircle}
          onClick={() => toast("Need help? Contact support@aiclips.studio")}
          className={sidebarCollapsed ? "justify-center px-2" : "justify-start"}
          title={sidebarCollapsed ? "Help & Support" : undefined}
        >
          {!sidebarCollapsed && "Help & Support"}
        </Button>

        <Button
          variant="secondary"
          size="sm"
          fullWidth
          icon={sidebarCollapsed ? ChevronRight : ChevronLeft}
          onClick={() => dispatch(toggleSidebar())}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden md:inline-flex"
        >
          {!sidebarCollapsed && "Collapse"}
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={`hidden md:block shrink-0 border-r border-slate-800/80 bg-slate-950/70 transition-[width] duration-200 ease-in-out ${
          sidebarCollapsed ? "w-16" : "w-60"
        } sticky top-[57px] h-[calc(100vh-57px)] overflow-y-auto`}
      >
        {navContent}
      </aside>

      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => dispatch(setMobileSidebarOpen(false))}
            aria-hidden="true"
          />
          <div className="relative w-64 bg-slate-950 border-r border-slate-800 h-full z-10 flex flex-col">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <span className="font-bold text-sm text-white">AI Clip Studio</span>
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                icon={X}
                aria-label="Close navigation menu"
                onClick={() => dispatch(setMobileSidebarOpen(false))}
              />
            </div>
            <div className="flex-1 overflow-y-auto">{navContent}</div>
          </div>
        </div>
      )}
    </>
  );
}
