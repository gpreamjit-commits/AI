import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  Calendar,
  Download,
  Moon,
  Activity,
  Apple,
  Heart
} from "lucide-react";
import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import { useStorage, DailyEntry } from "@/context/StorageContext";
import { format, subDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from "date-fns";

export default function Reports() {
  const [timeframe, setTimeframe] = useState<"week" | "month">("week");
  const { dailyEntries } = useStorage();

  const getSleepValue = (val: string) => {
    if (val === "low") return 5;
    if (val === "normal") return 7;
    if (val === "high") return 9;
    return 0;
  };

  const getActivityValue = (val: string) => {
    if (val === "none") return 0;
    if (val === "light") return 30;
    if (val === "moderate") return 60;
    return 0;
  };

  // Prepare data for the last 7 days
  const weeklyData = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dateStr = format(date, "yyyy-MM-dd");
    const entry = dailyEntries.find(e => e.date === dateStr);

    return {
      day: format(date, "EEE"),
      score: entry?.score || 0,
      sleep: entry ? getSleepValue(entry.sleepDuration) : 0,
      activity: entry ? getActivityValue(entry.activity) : 0,
    };
  });

  // Simple aggregation for "month" (just showing last 4 weeks averages for calc simplicity)
  const monthlyTrend = [
    { week: "Week 1", score: 65 }, // Placeholder for previous history not available in this simple localstorage
    { week: "Week 2", score: 70 },
    { week: "Week 3", score: 75 },
    { week: "This Week", score: weeklyData.reduce((acc, curr) => acc + curr.score, 0) / (weeklyData.filter(d => d.score > 0).length || 1) },
  ];

  const avgScore = Math.round(weeklyData.reduce((acc, curr) => acc + curr.score, 0) / 7);
  const avgSleep = (weeklyData.reduce((acc, curr) => acc + curr.sleep, 0) / 7).toFixed(1);
  const activeDays = weeklyData.filter(d => d.activity > 0).length;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-primary" />
              Reports & Trends
            </h1>
            <p className="text-muted-foreground">Track your wellness progress over time</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant={timeframe === "week" ? "default" : "outline"}
              size="sm"
              onClick={() => setTimeframe("week")}
            >
              <Calendar className="w-4 h-4 mr-1" />
              This Week
            </Button>
            <Button
              variant={timeframe === "month" ? "default" : "outline"}
              size="sm"
              onClick={() => setTimeframe("month")}
            >
              <Calendar className="w-4 h-4 mr-1" />
              This Month
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-1" />
              Export
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card variant="glass">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Score (7d)</p>
                  <p className="text-3xl font-bold text-foreground">{avgScore}</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-wellness-teal-light flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
              </div>
              <p className="text-xs text-status-good mt-2">Based on last 7 days</p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Sleep</p>
                  <p className="text-3xl font-bold text-foreground">{avgSleep}h</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-wellness-lavender-light flex items-center justify-center">
                  <Moon className="w-6 h-6 text-wellness-lavender" />
                </div>
              </div>
              <p className="text-xs text-status-good mt-2">Target: 7-8h</p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Activity Days</p>
                  <p className="text-3xl font-bold text-foreground">{activeDays}/7</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-wellness-mint-light flex items-center justify-center">
                  <Activity className="w-6 h-6 text-wellness-mint" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Goal: 5 days</p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Diet Score</p>
                  <p className="text-3xl font-bold text-foreground">-</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-wellness-rose-light flex items-center justify-center">
                  <Apple className="w-6 h-6 text-wellness-rose" />
                </div>
              </div>
              <p className="text-xs text-status-warning mt-2">Not enough data</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Lifestyle Score Trend */}
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="text-lg">Lifestyle Score Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={timeframe === "week" ? weeklyData : monthlyTrend}>
                    <defs>
                      <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(174, 60%, 51%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(174, 60%, 51%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(200, 20%, 90%)" />
                    <XAxis
                      dataKey={timeframe === "week" ? "day" : "week"}
                      stroke="hsl(220, 15%, 50%)"
                      fontSize={12}
                    />
                    <YAxis
                      domain={[0, 100]}
                      stroke="hsl(220, 15%, 50%)"
                      fontSize={12}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(0, 0%, 100%)",
                        border: "1px solid hsl(200, 20%, 90%)",
                        borderRadius: "12px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="hsl(174, 60%, 51%)"
                      strokeWidth={3}
                      fill="url(#scoreGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Sleep & Activity */}
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="text-lg">Sleep & Activity Correlation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(200, 20%, 90%)" />
                    <XAxis dataKey="day" stroke="hsl(220, 15%, 50%)" fontSize={12} />
                    <YAxis stroke="hsl(220, 15%, 50%)" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(0, 0%, 100%)",
                        border: "1px solid hsl(200, 20%, 90%)",
                        borderRadius: "12px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="sleep"
                      stroke="hsl(260, 50%, 70%)"
                      strokeWidth={2}
                      dot={{ fill: "hsl(260, 50%, 70%)" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="activity"
                      stroke="hsl(158, 55%, 60%)"
                      strokeWidth={2}
                      dot={{ fill: "hsl(158, 55%, 60%)" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-wellness-lavender" />
                  <span className="text-xs text-muted-foreground">Sleep (hrs)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-wellness-mint" />
                  <span className="text-xs text-muted-foreground">Activity (min)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Summary */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Heart className="w-5 h-5 text-wellness-rose" />
              Weekly Summary & Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl bg-wellness-teal-light">
              <h4 className="font-medium text-foreground mb-2">💡 AI Recommendation</h4>
              <p className="text-sm text-muted-foreground">
                Keep tracking your daily habits to get more personalized insights!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
