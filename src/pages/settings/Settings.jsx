import React, { useState } from "react";
import { User, Bell, CreditCard, Shield, LogOut, Check, Zap } from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { selectUser } from "../../redux/selectors";
import { logout } from "../../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import toast from "react-hot-toast";

export default function Settings() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(selectUser);

  const [name, setName] = useState(user?.name || "Alex Mercer");
  const [email, setEmail] = useState(user?.email || "alex@creatorlabs.ai");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [browserNotifications, setBrowserNotifications] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    toast.success("Profile updated successfully!");
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth/login");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Account Settings</h1>
        <p className="text-xs text-slate-400 mt-1">
          Manage your profile information, subscription tier, and processing credits
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile Card */}
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-5">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <User className="w-4 h-4 text-purple-400" />
            Profile Information
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input
                label="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" size="sm">
                Save Profile
              </Button>
            </div>
          </form>
        </div>

        {/* Subscription & Credits Card */}
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <CreditCard className="w-4 h-4 text-purple-400" />
              Subscription & AI Processing Quota
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
              Creator Pro Plan
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Monthly Processing Minutes</span>
              <span className="font-mono font-bold text-white">
                {user?.credits ?? 85} / {user?.totalMinutes ?? 120} mins remaining
              </span>
            </div>
            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"
                style={{ width: "70%" }}
              />
            </div>
            <p className="text-[11px] text-slate-500">
              Next quota refill on Dec 1, 2026. Unused minutes roll over automatically.
            </p>
          </div>
        </div>

        {/* Notifications */}
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Bell className="w-4 h-4 text-purple-400" />
            Notification Preferences
          </div>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 cursor-pointer">
              <div>
                <div className="text-xs font-semibold text-slate-200">Email Notifications</div>
                <div className="text-[11px] text-slate-400">Receive email when video processing finishes</div>
              </div>
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="rounded text-purple-600 bg-slate-900 border-slate-700"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 cursor-pointer">
              <div>
                <div className="text-xs font-semibold text-slate-200">Browser Push Alerts</div>
                <div className="text-[11px] text-slate-400">Notify in browser when export is ready</div>
              </div>
              <input
                type="checkbox"
                checked={browserNotifications}
                onChange={(e) => setBrowserNotifications(e.target.checked)}
                className="rounded text-purple-600 bg-slate-900 border-slate-700"
              />
            </label>
          </div>
        </div>

        {/* Sign Out Card */}
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-white">Session Security</div>
            <div className="text-xs text-slate-400">Sign out of your active account session</div>
          </div>
          <Button
            onClick={handleLogout}
            variant="danger"
            size="sm"
            icon={LogOut}
          >
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}
