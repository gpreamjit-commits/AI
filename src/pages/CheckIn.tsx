import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { useStorage } from "@/context/StorageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckInOption } from "@/components/wellness/CheckInOption";
import { ArrowRight, Moon, Smartphone, Activity, Apple, Droplets, Heart, CheckCircle2 } from "lucide-react";

export default function CheckIn() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [data, setData] = useState({
    sleepDuration: "",
    lateSleep: false,
    screenTime: "",
    lateMobile: false,
    activity: "",
    breakfast: "",
    lunch: "",
    dinner: "",
    water: "",
    mood: "",
  });

  const updateField = (field: string, value: string | boolean) => {
    setData({ ...data, [field]: value });
  };

  const { saveEntry } = useStorage();

  const handleSubmit = () => {
    saveEntry({
      sleepDuration: data.sleepDuration,
      lateSleep: data.lateSleep,
      screenTime: data.screenTime,
      lateMobile: data.lateMobile,
      activity: data.activity,
      breakfast: data.breakfast,
      lunch: data.lunch,
      dinner: data.dinner,
      water: data.water,
      mood: data.mood,
    });
    setSubmitted(true);
    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);
  };

  if (submitted) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-status-good/20 flex items-center justify-center mb-6">
            <CheckCircle2 className="w-10 h-10 text-status-good" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Check-in Complete!</h1>
          <p className="text-muted-foreground text-center mb-6">
            Great job! Your daily data has been recorded.<br />
            Redirecting to your dashboard...
          </p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-foreground mb-2">Daily Check-in</h1>
          <p className="text-muted-foreground">Quick lifestyle snapshot - takes less than 2 minutes</p>
        </div>

        {/* Sleep Section */}
        <Card variant="glass">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Moon className="w-5 h-5 text-wellness-lavender" />
              Sleep
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">How long did you sleep last night?</p>
              <div className="flex flex-wrap gap-3">
                <CheckInOption
                  icon="😴"
                  label="< 6 hrs"
                  selected={data.sleepDuration === "low"}
                  onClick={() => updateField("sleepDuration", "low")}
                  variant="bad"
                />
                <CheckInOption
                  icon="😊"
                  label="6-8 hrs"
                  selected={data.sleepDuration === "normal"}
                  onClick={() => updateField("sleepDuration", "normal")}
                  variant="good"
                />
                <CheckInOption
                  icon="😴"
                  label="> 8 hrs"
                  selected={data.sleepDuration === "high"}
                  onClick={() => updateField("sleepDuration", "high")}
                  variant="neutral"
                />
              </div>
            </div>
            <div className="flex items-center space-x-3 pt-2">
              <Checkbox
                id="lateSleep"
                checked={data.lateSleep}
                onCheckedChange={(checked) => updateField("lateSleep", checked as boolean)}
              />
              <label htmlFor="lateSleep" className="text-sm text-foreground cursor-pointer">
                Slept after 11:30 PM
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Screen Time Section */}
        <Card variant="glass">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Smartphone className="w-5 h-5 text-wellness-peach" />
              Screen Time
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Total screen time today?</p>
              <div className="flex flex-wrap gap-3">
                <CheckInOption
                  icon="👍"
                  label="< 3 hrs"
                  selected={data.screenTime === "low"}
                  onClick={() => updateField("screenTime", "low")}
                  variant="good"
                />
                <CheckInOption
                  icon="⚠️"
                  label="3-6 hrs"
                  selected={data.screenTime === "normal"}
                  onClick={() => updateField("screenTime", "normal")}
                  variant="neutral"
                />
                <CheckInOption
                  icon="😬"
                  label="> 6 hrs"
                  selected={data.screenTime === "high"}
                  onClick={() => updateField("screenTime", "high")}
                  variant="bad"
                />
              </div>
            </div>
            <div className="flex items-center space-x-3 pt-2">
              <Checkbox
                id="lateMobile"
                checked={data.lateMobile}
                onCheckedChange={(checked) => updateField("lateMobile", checked as boolean)}
              />
              <label htmlFor="lateMobile" className="text-sm text-foreground cursor-pointer">
                Used mobile after 11:30 PM
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Activity Section */}
        <Card variant="glass">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Activity className="w-5 h-5 text-wellness-mint" />
              Physical Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <CheckInOption
                icon="🛋️"
                label="None"
                selected={data.activity === "none"}
                onClick={() => updateField("activity", "none")}
                variant="bad"
              />
              <CheckInOption
                icon="🚶"
                label="Light"
                selected={data.activity === "light"}
                onClick={() => updateField("activity", "light")}
                variant="neutral"
              />
              <CheckInOption
                icon="🏃"
                label="Moderate"
                selected={data.activity === "moderate"}
                onClick={() => updateField("activity", "moderate")}
                variant="good"
              />
            </div>
          </CardContent>
        </Card>

        {/* Diet Section */}
        <Card variant="glass">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Apple className="w-5 h-5 text-wellness-rose" />
              Diet
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Breakfast</p>
              <div className="flex flex-wrap gap-3">
                <CheckInOption
                  icon="🥗"
                  label="Healthy"
                  selected={data.breakfast === "healthy"}
                  onClick={() => updateField("breakfast", "healthy")}
                  variant="good"
                />
                <CheckInOption
                  icon="⏭️"
                  label="Skipped"
                  selected={data.breakfast === "skipped"}
                  onClick={() => updateField("breakfast", "skipped")}
                  variant="bad"
                />
                <CheckInOption
                  icon="🍩"
                  label="Unhealthy"
                  selected={data.breakfast === "unhealthy"}
                  onClick={() => updateField("breakfast", "unhealthy")}
                  variant="bad"
                />
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Lunch</p>
              <div className="flex flex-wrap gap-3">
                <CheckInOption
                  icon="🏠"
                  label="Home food"
                  selected={data.lunch === "home"}
                  onClick={() => updateField("lunch", "home")}
                  variant="good"
                />
                <CheckInOption
                  icon="🍔"
                  label="Outside food"
                  selected={data.lunch === "outside"}
                  onClick={() => updateField("lunch", "outside")}
                  variant="neutral"
                />
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Dinner</p>
              <div className="flex flex-wrap gap-3">
                <CheckInOption
                  icon="🥒"
                  label="Light & Early"
                  selected={data.dinner === "light"}
                  onClick={() => updateField("dinner", "light")}
                  variant="good"
                />
                <CheckInOption
                  icon="🍝"
                  label="Heavy or Late"
                  selected={data.dinner === "heavy"}
                  onClick={() => updateField("dinner", "heavy")}
                  variant="bad"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Hydration Section */}
        <Card variant="glass">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Droplets className="w-5 h-5 text-wellness-teal" />
              Water Intake
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <CheckInOption
                icon="🥤"
                label="Low"
                selected={data.water === "low"}
                onClick={() => updateField("water", "low")}
                variant="bad"
              />
              <CheckInOption
                icon="💧"
                label="Adequate"
                selected={data.water === "adequate"}
                onClick={() => updateField("water", "adequate")}
                variant="good"
              />
              <CheckInOption
                icon="🌊"
                label="High"
                selected={data.water === "high"}
                onClick={() => updateField("water", "high")}
                variant="good"
              />
            </div>
          </CardContent>
        </Card>

        {/* Mood Section */}
        <Card variant="glass">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Heart className="w-5 h-5 text-wellness-rose" />
              Mood & Stress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <CheckInOption
                icon="😊"
                label="Good"
                selected={data.mood === "good"}
                onClick={() => updateField("mood", "good")}
                variant="good"
              />
              <CheckInOption
                icon="😐"
                label="Normal"
                selected={data.mood === "normal"}
                onClick={() => updateField("mood", "normal")}
                variant="neutral"
              />
              <CheckInOption
                icon="😰"
                label="Stressed"
                selected={data.mood === "stressed"}
                onClick={() => updateField("mood", "stressed")}
                variant="bad"
              />
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <Button variant="wellness" size="xl" className="w-full" onClick={handleSubmit}>
          Complete Check-in
          <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </AppLayout>
  );
}
