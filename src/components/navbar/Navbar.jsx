import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  Zap,
  Upload,
  Bell,
  ChevronDown,
  Settings,
  LogOut,
  Menu,
  Film,
} from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { selectUser, selectSelectedProject } from "../../redux/selectors";
import { openUploadModal, setMobileSidebarOpen } from "../../redux/slices/uiSlice";
import { logout } from "../../redux/slices/authSlice";
import { Button, Badge, Avatar, Dropdown, Popover } from "../ui";

export default function Navbar() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(selectUser);
  const selectedProject = useAppSelector(selectSelectedProject);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl px-4 sm:px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            iconOnly
            icon={Menu}
            aria-label="Open navigation menu"
            onClick={() => dispatch(setMobileSidebarOpen(true))}
            className="md:hidden"
          />

          <Link to="/dashboard" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-600/30 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
            </div>
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="font-extrabold text-sm tracking-tight text-white">
                AI Clip Studio
              </span>
              <Badge variant="primary" size="xs">
                PRO
              </Badge>
            </div>
          </Link>

          {selectedProject && (
            <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-slate-800 text-xs">
              <span className="text-slate-500 font-medium">Project:</span>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 font-semibold max-w-[200px] truncate">
                <Film className="w-3.5 h-3.5 text-purple-400 shrink-0" aria-hidden="true" />
                <span className="truncate">{selectedProject.title}</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs shadow-inner">
            <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" aria-hidden="true" />
            <span className="text-slate-300 font-medium">
              <strong className="text-white">{user?.credits ?? 85}</strong> /{" "}
              {user?.totalMinutes ?? 120} mins
            </span>
          </div>

          <Button
            size="sm"
            icon={Upload}
            onClick={() => dispatch(openUploadModal())}
          >
            <span className="hidden sm:inline">Upload Video</span>
          </Button>

          <Popover
            trigger={
              <Button
                variant="secondary"
                size="sm"
                iconOnly
                icon={Bell}
                aria-label="View notifications"
                className="relative"
              />
            }
          >
            <div className="font-bold text-slate-200 pb-2 border-b border-slate-800 flex justify-between">
              <span>Notifications</span>
              <span className="text-purple-400 text-[10px]">Mark all read</span>
            </div>
            <div className="py-2 space-y-2">
              <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                <div className="font-semibold text-emerald-400">Processing Complete</div>
                <div className="text-slate-400 text-[11px] mt-0.5">
                  3 vertical clips rendered for &quot;YC Podcast&quot;
                </div>
              </div>
              <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                <div className="font-semibold text-purple-400">Monthly Quota Renewed</div>
                <div className="text-slate-400 text-[11px] mt-0.5">
                  120 AI processing minutes added to your account.
                </div>
              </div>
            </div>
          </Popover>

          <Dropdown
            header={
              <div>
                <p className="text-xs font-bold text-white truncate">
                  {user?.name || "Creator"}
                </p>
                <p className="text-[11px] text-slate-400 truncate">
                  {user?.email || "user@studio.ai"}
                </p>
              </div>
            }
            trigger={
              <div className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-colors">
                <Avatar
                  name={user?.name || "Creator"}
                  src={user?.avatar}
                  size="sm"
                  status="online"
                />
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
              </div>
            }
            items={[
              {
                id: "settings",
                label: "Settings & Account",
                icon: Settings,
                onClick: () => navigate("/settings"),
              },
              {
                id: "logout",
                label: "Sign Out",
                icon: LogOut,
                danger: true,
                dividerBefore: true,
                onClick: handleLogout,
              },
            ]}
          />
        </div>
      </div>
    </header>
  );
}
