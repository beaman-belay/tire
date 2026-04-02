import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: React.ReactNode;
  colorScheme?: "primary" | "info" | "warning" | "destructive";
  delay?: number;
}

export const StatCard = ({ title, value, change, changeType = "neutral", icon, colorScheme = "primary", delay = 0 }: StatCardProps) => {
  return (
    <div className={cn(
      "stat-card animate-fade-up",
      `stat-card-${colorScheme}`,
      delay === 1 && "animate-fade-up-delay-1",
      delay === 2 && "animate-fade-up-delay-2",
      delay === 3 && "animate-fade-up-delay-3",
      delay === 4 && "animate-fade-up-delay-4",
    )}>
      {/* Top accent line */}
      <div className={cn(
        "absolute top-0 left-4 right-4 h-[2px] rounded-b-full opacity-60",
        colorScheme === "primary" && "bg-primary",
        colorScheme === "info" && "bg-info",
        colorScheme === "warning" && "bg-warning",
        colorScheme === "destructive" && "bg-destructive",
      )} />
      
      <div className="flex items-start justify-between relative z-10">
        <div className="space-y-1.5">
          <p className="text-[13px] text-muted-foreground font-medium">{title}</p>
          <p className="text-[28px] font-extrabold text-card-foreground tracking-tight leading-none">{value}</p>
          {change && (
            <p
              className={cn(
                "text-xs font-semibold flex items-center gap-1 mt-1",
                changeType === "positive" && "text-success",
                changeType === "negative" && "text-destructive",
                changeType === "neutral" && "text-muted-foreground"
              )}
            >
              {change}
            </p>
          )}
        </div>
        <div className={cn(
          "h-12 w-12 rounded-xl flex items-center justify-center relative overflow-hidden",
          colorScheme === "primary" && "bg-primary/10",
          colorScheme === "info" && "bg-info/10",
          colorScheme === "warning" && "bg-warning/10",
          colorScheme === "destructive" && "bg-destructive/10",
        )}>
          <div className="relative z-10">{icon}</div>
        </div>
      </div>
    </div>
  );
};
