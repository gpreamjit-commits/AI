import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ScoreGaugeProps {
  score: number;
  label: string;
  size?: "sm" | "md" | "lg";
  showTrend?: boolean;
  trend?: "up" | "down" | "stable";
}

export function ScoreGauge({ score, label, size = "md", showTrend = false, trend = "stable" }: ScoreGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  const getScoreColor = (value: number) => {
    if (value >= 80) return "text-status-good";
    if (value >= 60) return "text-wellness-teal";
    if (value >= 40) return "text-status-warning";
    return "text-status-danger";
  };

  const getStrokeColor = (value: number) => {
    if (value >= 80) return "stroke-status-good";
    if (value >= 60) return "stroke-wellness-teal";
    if (value >= 40) return "stroke-status-warning";
    return "stroke-status-danger";
  };

  const sizeClasses = {
    sm: "w-24 h-24",
    md: "w-32 h-32",
    lg: "w-40 h-40",
  };

  const fontSizes = {
    sm: "text-xl",
    md: "text-3xl",
    lg: "text-4xl",
  };

  return (
    <div className="flex flex-col items-center">
      <div className={cn("relative", sizeClasses[size])}>
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
            className="stroke-muted"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            className={cn("transition-all duration-1000 ease-out", getStrokeColor(animatedScore))}
            style={{
              strokeDasharray: circumference,
              strokeDashoffset,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("font-bold transition-all duration-500", fontSizes[size], getScoreColor(animatedScore))}>
            {animatedScore}
          </span>
          {showTrend && (
            <span className={cn(
              "text-xs",
              trend === "up" && "text-status-good",
              trend === "down" && "text-status-danger",
              trend === "stable" && "text-muted-foreground"
            )}>
              {trend === "up" && "↑ +5%"}
              {trend === "down" && "↓ -3%"}
              {trend === "stable" && "— stable"}
            </span>
          )}
        </div>
      </div>
      <span className="mt-2 text-sm font-medium text-muted-foreground">{label}</span>
    </div>
  );
}
