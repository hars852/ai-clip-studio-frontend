import { useState } from "react";
import { User, Bell, CreditCard, LogOut } from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { selectUser } from "../../redux/selectors";
import { logout } from "../../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "../../components/layout/PageHeader";
import { Badge, Button, Card, Input, Progress, Switch } from "../../components/ui";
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

  const credits = user?.credits ?? 85;
  const totalMinutes = user?.totalMinutes ?? 120;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <PageHeader
        title="Account Settings"
        subtitle="Manage your profile information, subscription tier, and processing credits"
        breadcrumbs={[
          { label: "Dashboard", to: "/dashboard" },
          { label: "Settings" },
        ]}
      />

      <div className="space-y-6">
        <Card padding="lg" className="rounded-3xl space-y-5">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <User className="w-4 h-4 text-purple-400" aria-hidden="true" />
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
                type="email"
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
        </Card>

        <Card padding="lg" className="rounded-3xl space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <CreditCard className="w-4 h-4 text-purple-400" aria-hidden="true" />
              Subscription &amp; AI Processing Quota
            </div>
            <Badge variant="primary" size="sm">
              Creator Pro Plan
            </Badge>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <Progress
              value={credits}
              max={totalMinutes}
              label={`Monthly Processing Minutes (${credits} / ${totalMinutes} mins remaining)`}
              size="md"
            />
            <p className="text-[11px] text-slate-500">
              Next quota refill on Dec 1, 2026. Unused minutes roll over automatically.
            </p>
          </div>
        </Card>

        <Card padding="lg" className="rounded-3xl space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Bell className="w-4 h-4 text-purple-400" aria-hidden="true" />
            Notification Preferences
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <Switch
                label="Email Notifications"
                description="Receive email when video processing finishes"
                checked={emailNotifications}
                onChange={setEmailNotifications}
              />
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <Switch
                label="Browser Push Alerts"
                description="Notify in browser when export is ready"
                checked={browserNotifications}
                onChange={setBrowserNotifications}
              />
            </div>
          </div>
        </Card>

        <Card padding="lg" className="rounded-3xl flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-white">Session Security</div>
            <div className="text-xs text-slate-400">
              Sign out of your active account session
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="destructive"
            size="sm"
            icon={LogOut}
          >
            Sign Out
          </Button>
        </Card>
      </div>
    </div>
  );
}
