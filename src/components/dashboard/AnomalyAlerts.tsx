import { AlertTriangle, ArrowRight, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Alert {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  description: string;
  time: string;
}

const alerts: Alert[] = [
  {
    id: "1",
    type: "critical",
    title: "Scrap Count Variance Detected",
    description: "42 tyres missing between scrap records and physical count at Depot A",
    time: "2h ago",
  },
  {
    id: "2",
    type: "warning",
    title: "Inner Tube Stock Anomaly",
    description: "Issue rate exceeds consumption pattern — possible theft exposure",
    time: "4h ago",
  },
  {
    id: "3",
    type: "warning",
    title: "Unapproved Tyre Reuse",
    description: "3 tyres reused from scrap pile without supervisor approval at Site C",
    time: "6h ago",
  },
  {
    id: "4",
    type: "info",
    title: "Physical Verification Due",
    description: "Quarterly verification for Depot B is overdue by 5 days",
    time: "1d ago",
  },
];

const typeStyles = {
  critical: {
    dot: "bg-destructive",
    badge: "bg-destructive/10 text-destructive border-destructive/20",
    border: "border-l-destructive",
  },
  warning: {
    dot: "bg-warning",
    badge: "bg-warning/10 text-warning border-warning/20",
    border: "border-l-warning",
  },
  info: {
    dot: "bg-info",
    badge: "bg-info/10 text-info border-info/20",
    border: "border-l-info",
  },
};

export const AnomalyAlerts = () => {
  return (
    <div className="glass-card p-5 animate-fade-up animate-fade-up-delay-3">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-warning/10 flex items-center justify-center">
            <Shield className="h-4 w-4 text-warning icon-glow-warning" />
          </div>
          <div>
            <h3 className="font-semibold text-card-foreground text-[15px]">Anomaly Alerts</h3>
            <p className="text-[11px] text-muted-foreground">Real-time anomaly detection</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-primary">
          View All <ArrowRight className="h-3 w-3 ml-1" />
        </Button>
      </div>
      <div className="space-y-2">
        {alerts.map((alert) => {
          const styles = typeStyles[alert.type];
          return (
            <div
              key={alert.id}
              className={cn(
                "flex items-start gap-3 p-3 rounded-lg border-l-[3px] bg-muted/30 hover:bg-muted/60 transition-all duration-200 cursor-pointer group",
                styles.border
              )}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-sm font-semibold text-card-foreground truncate group-hover:text-foreground transition-colors">
                    {alert.title}
                  </p>
                  <span className={cn("text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border", styles.badge)}>
                    {alert.type}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-1">{alert.description}</p>
              </div>
              <span className="text-[11px] text-muted-foreground/70 shrink-0 font-medium">{alert.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
