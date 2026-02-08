import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Shield,
  Download,
  Trash2,
  Moon,
  LogOut,
  ChevronRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useStorage } from "@/context/StorageContext";

export default function Settings() {
  const navigate = useNavigate();
  const { settings, updateSettings, user, logout } = useStorage();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <SettingsIcon className="w-6 h-6 text-primary" />
            Settings
          </h1>
          <p className="text-muted-foreground">Manage your preferences and privacy</p>
        </div>

        {/* Profile */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <User className="w-5 h-5" />
              Profile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/50">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-wellness-lavender to-wellness-peach flex items-center justify-center">
                <span className="text-xl font-bold text-primary-foreground">
                  {user?.name?.charAt(0) || "U"}
                </span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground">{user?.name || "Guest User"}</p>
                <p className="text-sm text-muted-foreground">{user?.email || "guest@example.com"}</p>
                <p className="text-xs text-muted-foreground mt-1">Member since Jan 2024</p>
              </div>
              <Button variant="outline" size="sm">
                Edit
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="notifications" className="text-foreground">Push Notifications</Label>
                <p className="text-xs text-muted-foreground">Receive wellness tips and updates</p>
              </div>
              <Switch
                id="notifications"
                checked={settings.notifications}
                onCheckedChange={(checked) => updateSettings({ notifications: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="reminders" className="text-foreground">Daily Check-in Reminders</Label>
                <p className="text-xs text-muted-foreground">Get reminded at your preferred time</p>
              </div>
              <Switch
                id="reminders"
                checked={settings.reminders}
                onCheckedChange={(checked) => updateSettings({ reminders: checked })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Moon className="w-5 h-5" />
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="darkMode" className="text-foreground">Dark Mode</Label>
                <p className="text-xs text-muted-foreground">Switch to dark theme</p>
              </div>
              <Switch
                id="darkMode"
                checked={settings.darkMode}
                onCheckedChange={(checked) => updateSettings({ darkMode: checked })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Data */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Privacy & Data
            </CardTitle>
            <CardDescription>
              Control how your data is used and stored
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="shareData" className="text-foreground">Share Anonymous Data</Label>
                <p className="text-xs text-muted-foreground">Help improve our AI algorithms</p>
              </div>
              <Switch
                id="shareData"
                checked={settings.shareData}
                onCheckedChange={(checked) => updateSettings({ shareData: checked })}
              />
            </div>
            <div className="pt-4 border-t border-border space-y-3">
              <Button variant="outline" className="w-full justify-between">
                <span className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download My Data
                </span>
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" className="w-full justify-between text-status-danger hover:text-status-danger hover:bg-status-danger/10">
                <span className="flex items-center gap-2">
                  <Trash2 className="w-4 h-4" />
                  Delete All My Data
                </span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Legal */}
        <Card variant="wellness">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-4">
              <strong>Medical Disclaimer:</strong> This application provides lifestyle awareness and
              improvement guidance only. It does not diagnose, treat, or replace professional
              medical consultation. Always consult a healthcare provider for medical advice.
            </p>
            <div className="flex gap-4 text-sm">
              <Button variant="link" size="sm" className="p-0 h-auto">Terms of Service</Button>
              <Button variant="link" size="sm" className="p-0 h-auto">Privacy Policy</Button>
            </div>
          </CardContent>
        </Card>

        {/* Logout */}
        <Button
          variant="outline"
          className="w-full"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </div>
    </AppLayout>
  );
}
