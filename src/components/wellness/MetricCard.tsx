import { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MetricCardProps {
  icon: ReactNode;
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: "up" | "down" | "stable";
  trendValue?: string;
  variant?: "default" | "wellness" | "warning" | "danger";
}

export function MetricCard({ 
  icon, 
  title, 
  value, 
  subtitle, 
  trend, 
  trendValue,
  variant = "default" 
}: MetricCardProps) {
  return (
    <Card 
      variant="glass" 
      className={cn(
        "p-5 hover:shadow-elevated transition-all duration-300 hover:-translate-y-0.5",
        variant === "wellness" && "border-wellness-teal/20",
        variant === "warning" && "border-status-warning/20 bg-status-warning/5",
        variant === "danger" && "border-status-danger/20 bg-status-danger/5"
      )}
    >
      <div className="flex items-start justify-between">
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center",
          variant === "default" && "bg-wellness-teal-light text-primary",
          variant === "wellness" && "bg-wellness-mint-light text-wellness-mint",
          variant === "warning" && "bg-status-warning/10 text-status-warning",
          variant === "danger" && "bg-status-danger/10 text-status-danger"
        )}>
          {icon}
        </div>
        {trend && (
          <div className={cn(
            "flex items-center gap-1 text-xs font-medium",
            trend === "up" && "text-status-good",
            trend === "down" && "text-status-danger",
            trend === "stable" && "text-muted-foreground"
          )}>
            {trend === "up" && <TrendingUp className="w-3 h-3" />}
            {trend === "down" && <TrendingDown className="w-3 h-3" />}
            {trend === "stable" && <Minus className="w-3 h-3" />}
            {trendValue}
          </div>
        )}
      </div>
      <div className="mt-4">
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-sm text-muted-foreground mt-0.5">{title}</p>
        {subtitle && (
          <p className="text-xs text-muted-foreground/70 mt-1">{subtitle}</p>
        )}
      </div>
    </Card>
  );
}
