import { ClipboardCheck, PackageCheck, Wrench, AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Activity {
  id: string;
  action: string;
  detail: string;
  time: string;
  icon: React.ReactNode;
  iconBg: string;
}

const activities: Activity[] = [
  {
    id: "1",
    action: "Tyre Installed",
    detail: "Serial TYR-2024-0892 fitted on KA-01-AB-1234 (Pos: RF)",
    time: "25 min ago",
    icon: <Wrench className="h-3.5 w-3.5 text-primary" />,
    iconBg: "bg-primary/10",
  },
  {
    id: "2",
    action: "Stock Received",
    detail: "24x Bridgestone R194 received at Central Warehouse",
    time: "1h ago",
    icon: <PackageCheck className="h-3.5 w-3.5 text-success" />,
    iconBg: "bg-success/10",
  },
  {
    id: "3",
    action: "Verification Complete",
    detail: "Depot C quarterly verification — 2 variances found",
    time: "3h ago",
    icon: <ClipboardCheck className="h-3.5 w-3.5 text-warning" />,
    iconBg: "bg-warning/10",
  },
  {
    id: "4",
    action: "Scrap Approved",
    detail: "12 tyres scrapped after life-cycle assessment by Supervisor",
    time: "5h ago",
    icon: <CheckCircle2 className="h-3.5 w-3.5 text-success" />,
    iconBg: "bg-success/10",
  },
  {
    id: "5",
    action: "Anomaly Flagged",
    detail: "Unusual removal pattern on Vehicle KA-02-XY-7890",
    time: "8h ago",
    icon: <AlertTriangle className="h-3.5 w-3.5 text-destructive" />,
    iconBg: "bg-destructive/10",
  },
];

export const RecentActivity = () => (
  <div className="glass-card p-5 animate-fade-up animate-fade-up-delay-4">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h3 className="font-semibold text-card-foreground text-[15px]">Recent Activity</h3>
        <p className="text-[11px] text-muted-foreground mt-0.5">Latest tyre lifecycle events</p>
      </div>
      <button className="text-xs text-muted-foreground hover:text-primary font-medium flex items-center gap-1 transition-colors">
        View All <ArrowRight className="h-3 w-3" />
      </button>
    </div>
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-[15px] top-3 bottom-3 w-px bg-border" />

      <div className="space-y-1">
        {activities.map((a) => (
          <div key={a.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors relative">
            <div className={cn("h-[30px] w-[30px] rounded-full flex items-center justify-center shrink-0 relative z-10 ring-2 ring-card", a.iconBg)}>
              {a.icon}
            </div>
            <div className="flex-1 min-w-0 pt-0.5">
              <p className="text-sm font-medium text-card-foreground">{a.action}</p>
              <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">{a.detail}</p>
            </div>
            <span className="text-[10px] text-muted-foreground/60 shrink-0 pt-1 font-medium">{a.time}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);
