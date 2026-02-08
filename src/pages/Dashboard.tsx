import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScoreGauge } from "@/components/wellness/ScoreGauge";
import { MetricCard } from "@/components/wellness/MetricCard";
import { WeeklyHeatmap } from "@/components/wellness/WeeklyHeatmap";
import { Link } from "react-router-dom";
import { useStorage } from "@/context/StorageContext";
import { format, subDays, isSameDay } from "date-fns";
import {
  Moon,
  Activity,
  Apple,
  Droplets,
  Brain,
  Zap,
  TrendingUp,
  Calendar,
  Award,
  AlertTriangle,
  ArrowRight,
  Smartphone,
  Clock
} from "lucide-react";

export default function Dashboard() {
  const { user, dailyEntries, hasEntryForToday } = useStorage();

  // Get last 7 days data
  const weeklyData = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dateStr = format(date, "yyyy-MM-dd");
    const entry = dailyEntries.find(e => e.date === dateStr);
    return {
      day: format(date, "EEE"),
      score: entry?.score || 0
    };
  });

  const todayStr = format(new Date(), "yyyy-MM-dd");
  const todayEntry = dailyEntries.find(e => e.date === todayStr);
  const score = todayEntry?.score || 0;

  const achievements = [
    { icon: "🔥", label: "7-Day Streak" },
    { icon: "💪", label: "Exercise Champion" },
    { icon: "💤", label: "Sleep Master" },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Welcome back, {user?.name || "Guest"}! 👋</h1>
            <p className="text-muted-foreground">Here's your wellness overview for today</p>
          </div>
          <Link to="/checkin">
            <Button variant="wellness">
              <Calendar className="w-4 h-4" />
              {hasEntryForToday() ? "Edit Daily Check-in" : "Daily Check-in"}
            </Button>
          </Link>
        </div>

        {/* Main Score Section */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Lifestyle Score */}
          <Card variant="glass" className="lg:col-span-1">
            <CardHeader className="text-center pb-0">
              <CardTitle className="text-lg">Lifestyle Score</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center py-8">
              <ScoreGauge score={score} label="Overall Score" size="lg" showTrend trend="up" />
              <p className="text-sm text-muted-foreground mt-4 text-center">
                {score > 80 ? "You're doing great! Keep it up!" : "There's room for improvement."}
              </p>
            </CardContent>
          </Card>

          {/* Stress & Burnout - Simplified logic for demo */}
          <Card variant="glass" className="lg:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Stress & Energy Levels</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 rounded-2xl bg-status-good/10">
                  <Brain className="w-6 h-6 text-status-good mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{todayEntry?.mood === "stressed" ? "High" : "Low"}</p>
                  <p className="text-xs text-muted-foreground">Stress Level</p>
                </div>
                <div className="text-center p-4 rounded-2xl bg-wellness-teal-light">
                  <Zap className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{todayEntry ? "Good" : "-"}</p>
                  <p className="text-xs text-muted-foreground">Energy</p>
                </div>
                <div className="text-center p-4 rounded-2xl bg-status-warning/10">
                  <Clock className="w-6 h-6 text-status-warning mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{todayEntry?.lateSleep ? "Risk" : "Good"}</p>
                  <p className="text-xs text-muted-foreground">Sleep Schedule</p>
                </div>
                <div className="text-center p-4 rounded-2xl bg-wellness-lavender-light">
                  <Smartphone className="w-6 h-6 text-wellness-lavender mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{todayEntry?.screenTime === 'high' ? "High" : "OK"}</p>
                  <p className="text-xs text-muted-foreground">Screen Time</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Metrics Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            icon={<Moon className="w-5 h-5" />}
            title="Sleep"
            value={todayEntry?.sleepDuration || "-"}
            trend="stable"
            trendValue="-"
            variant="wellness"
          />
          <MetricCard
            icon={<Activity className="w-5 h-5" />}
            title="Activity"
            value={todayEntry?.activity || "-"}
            trend="stable"
            trendValue="-"
          />
          <MetricCard
            icon={<Apple className="w-5 h-5" />}
            title="Diet"
            value={todayEntry?.breakfast === 'healthy' ? "Good" : "Needs Work"}
            trend="up"
            trendValue="-"
            variant="wellness"
          />
          <MetricCard
            icon={<Droplets className="w-5 h-5" />}
            title="Hydration"
            value={todayEntry?.water || "-"}
            trend="stable"
            trendValue="-"
            variant="warning"
          />
        </div>

        {/* Weekly Heatmap & Insights */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card variant="glass">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Weekly Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <WeeklyHeatmap data={weeklyData} />
              <p className="text-sm text-muted-foreground mt-4">
                Track your consistent progress here.
              </p>
            </CardContent>
          </Card>

          <Card variant="glass">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-status-warning" />
                AI Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!todayEntry ? (
                <div className="p-4 rounded-xl bg-muted/50 border border-muted">
                  <p className="text-sm font-medium text-foreground mb-1">No data for today</p>
                  <p className="text-xs text-muted-foreground">Complete your check-in to get insights.</p>
                </div>
              ) : (
                <>
                  {todayEntry.lateSleep && (
                    <div className="p-4 rounded-xl bg-status-warning/10 border border-status-warning/20">
                      <p className="text-sm font-medium text-foreground mb-1">Late Sleep Detected</p>
                      <p className="text-xs text-muted-foreground">
                        Try to sleep a bit earlier tonight for better recovery.
                      </p>
                    </div>
                  )}
                  {todayEntry.screenTime === 'high' && (
                    <div className="p-4 rounded-xl bg-status-warning/10 border border-status-warning/20">
                      <p className="text-sm font-medium text-foreground mb-1">High Screen Time</p>
                      <p className="text-xs text-muted-foreground">
                        Consider taking a digital detox break.
                      </p>
                    </div>
                  )}
                  {todayEntry.activity === 'moderate' && (
                    <div className="p-4 rounded-xl bg-status-good/10 border border-status-good/20">
                      <p className="text-sm font-medium text-foreground mb-1">Good Activity!</p>
                      <p className="text-xs text-muted-foreground">
                        Great job keeping active today.
                      </p>
                    </div>
                  )}
                </>
              )}
              <Link to="/coach">
                <Button variant="soft" className="w-full">
                  Talk to AI Coach
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Achievements */}
        <Card variant="wellness">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Award className="w-5 h-5" />
              Recent Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-card/60 backdrop-blur"
                >
                  <span className="text-xl">{achievement.icon}</span>
                  <span className="text-sm font-medium text-foreground">{achievement.label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
