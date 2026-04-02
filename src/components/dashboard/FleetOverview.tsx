import { ArrowRight, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Vehicle {
  id: string;
  regNo: string;
  type: string;
  tyresInstalled: number;
  totalSlots: number;
  lastService: string;
  status: "active" | "maintenance" | "idle";
}

const vehicles: Vehicle[] = [
  { id: "1", regNo: "KA-01-AB-1234", type: "Tipper Truck", tyresInstalled: 10, totalSlots: 10, lastService: "2 days ago", status: "active" },
  { id: "2", regNo: "KA-01-CD-5678", type: "Transit Mixer", tyresInstalled: 8, totalSlots: 10, lastService: "1 week ago", status: "active" },
  { id: "3", regNo: "KA-02-EF-9012", type: "Loader", tyresInstalled: 4, totalSlots: 4, lastService: "3 days ago", status: "maintenance" },
  { id: "4", regNo: "KA-03-GH-3456", type: "Water Tanker", tyresInstalled: 6, totalSlots: 6, lastService: "5 days ago", status: "idle" },
];

const statusConfig = {
  active: { label: "Active", className: "bg-success/10 text-success border-success/20" },
  maintenance: { label: "Maintenance", className: "bg-warning/10 text-warning border-warning/20" },
  idle: { label: "Idle", className: "bg-muted text-muted-foreground border-border" },
};

export const FleetOverview = () => (
  <div className="glass-card p-5 animate-fade-up animate-fade-up-delay-4">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2.5">
        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Truck className="h-4 w-4 text-primary icon-glow-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-card-foreground text-[15px]">Fleet Overview</h3>
          <p className="text-[11px] text-muted-foreground">Vehicle tyre allocation status</p>
        </div>
      </div>
      <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-primary">
        View All <ArrowRight className="h-3 w-3 ml-1" />
      </Button>
    </div>
    <div className="space-y-2">
      {vehicles.map((v) => {
        const pct = (v.tyresInstalled / v.totalSlots) * 100;
        const sCfg = statusConfig[v.status];
        return (
          <div
            key={v.id}
            className="flex items-center gap-4 p-3 rounded-lg bg-muted/30 hover:bg-muted/60 transition-all duration-200 cursor-pointer group"
          >
            <div className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center shrink-0">
              <Truck className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-card-foreground">{v.regNo}</p>
                <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded border", sCfg.className)}>
                  {sCfg.label}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">{v.type} · Last service: {v.lastService}</p>
            </div>
            <div className="text-right shrink-0 w-24">
              <p className="text-xs font-semibold text-card-foreground mb-1.5">
                {v.tyresInstalled}/{v.totalSlots}
              </p>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-700",
                    pct === 100 ? "bg-success" : pct >= 70 ? "bg-primary" : "bg-warning"
                  )}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
