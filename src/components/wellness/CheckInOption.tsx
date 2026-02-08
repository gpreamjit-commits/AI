import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CheckInOptionProps {
  icon?: ReactNode;
  label: string;
  selected: boolean;
  onClick: () => void;
  variant?: "default" | "good" | "neutral" | "bad";
}

export function CheckInOption({ icon, label, selected, onClick, variant = "default" }: CheckInOptionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all duration-200 min-w-[80px]",
        selected 
          ? cn(
              "border-transparent shadow-card",
              variant === "default" && "bg-primary text-primary-foreground",
              variant === "good" && "bg-status-good text-primary-foreground",
              variant === "neutral" && "bg-status-warning text-primary-foreground",
              variant === "bad" && "bg-status-danger text-primary-foreground"
            )
          : "bg-card border-border hover:border-primary/30 hover:bg-muted/50"
      )}
    >
      {icon && <span className="text-xl">{icon}</span>}
      <span className="text-sm font-medium whitespace-nowrap">{label}</span>
    </button>
  );
}
