import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  Sparkles, 
  Zap, 
  Upload, 
  Bell, 
  ChevronDown, 
  User, 
  Settings, 
  LogOut, 
  Menu,
  Film
} from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { selectUser } from "../../redux/selectors";
import { selectSelectedProject } from "../../redux/selectors";
import { openUploadModal, setMobileSidebarOpen } from "../../redux/slices/uiSlice";
import { logout } from "../../redux/slices/authSlice";
import "./navbar.css";

export default function Navbar() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(selectUser);
  const selectedProject = useAppSelector(selectSelectedProject);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 navbar-glass px-4 sm:px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        {/* Left Section: Mobile menu toggle + Project/Brand Context */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => dispatch(setMobileSidebarOpen(true))}
            className="md:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to="/dashboard" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-600/30 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm tracking-tight text-white">
                  AI Clip Studio
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-400 border border-purple-500/30">
                  PRO
                </span>
              </div>
            </div>
          </Link>

          {/* Active Project Breadcrumb */}
          {selectedProject && (
            <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-slate-800 text-xs">
              <span className="text-slate-500 font-medium">Project:</span>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 font-semibold max-w-[200px] truncate">
                <Film className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span className="truncate">{selectedProject.title}</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Section: Credits, Quick Upload, Notifications, User Menu */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Credits Counter */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs shadow-inner">
            <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-slate-300 font-medium">
              <strong className="text-white">{user?.credits ?? 85}</strong> / {user?.totalMinutes ?? 120} mins
            </span>
          </div>

          {/* Quick Upload Action */}
          <button
            onClick={() => dispatch(openUploadModal())}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-purple-600/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Upload className="w-4 h-4" />
            <span className="hidden sm:inline">Upload Video</span>
          </button>

          {/* Notifications Popover Toggle */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl p-3 z-50 text-xs animate-in fade-in">
                <div className="font-bold text-slate-200 pb-2 border-b border-slate-800 flex justify-between">
                  <span>Notifications</span>
                  <span className="text-purple-400 text-[10px]">Mark all read</span>
                </div>
                <div className="py-2 space-y-2">
                  <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                    <div className="font-semibold text-emerald-400">Processing Complete</div>
                    <div className="text-slate-400 text-[11px] mt-0.5">
                      3 vertical clips rendered for "YC Podcast"
                    </div>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                    <div className="font-semibold text-purple-400">Monthly Quota Renewed</div>
                    <div className="text-slate-400 text-[11px] mt-0.5">
                      120 AI processing minutes added to your account.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-colors"
            >
              <img
                src={
                  user?.avatar ||
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                }
                alt={user?.name || "User"}
                className="w-7 h-7 rounded-lg object-cover ring-1 ring-purple-500/30"
              />
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl p-1.5 z-50 animate-in fade-in">
                <div className="px-3 py-2 border-b border-slate-800/80">
                  <p className="text-xs font-bold text-white truncate">{user?.name || "Creator"}</p>
                  <p className="text-[11px] text-slate-400 truncate">{user?.email || "user@studio.ai"}</p>
                </div>
                <div className="py-1">
                  <button
                    onClick={() => {
                      setProfileDropdownOpen(false);
                      navigate("/settings");
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    Settings & Account
                  </button>
                  <button
                    onClick={() => {
                      setProfileDropdownOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
