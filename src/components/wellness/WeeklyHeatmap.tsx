import { cn } from "@/lib/utils";

interface WeeklyHeatmapProps {
  data: { day: string; score: number }[];
}

export function WeeklyHeatmap({ data }: WeeklyHeatmapProps) {
  const getColorClass = (score: number) => {
    if (score >= 80) return "bg-status-good";
    if (score >= 60) return "bg-wellness-teal";
    if (score >= 40) return "bg-status-warning";
    if (score > 0) return "bg-status-danger";
    return "bg-muted";
  };

  return (
    <div className="flex gap-2">
      {data.map((item, index) => (
        <div key={index} className="flex flex-col items-center gap-2">
          <div
            className={cn(
              "w-10 h-10 rounded-xl transition-all duration-300 hover:scale-110",
              getColorClass(item.score)
            )}
            title={`${item.day}: ${item.score}`}
          />
          <span className="text-xs text-muted-foreground">{item.day}</span>
        </div>
      ))}
    </div>
  );
}
