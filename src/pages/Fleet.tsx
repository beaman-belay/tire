import { Truck, Search, MapPin, Gauge, Wrench, AlertTriangle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { MOCK_VEHICLES } from "@/data/mockData";

const statusCfg: Record<string, { label: string; color: string; bg: string; border: string }> = {
  active: { label: "Active", color: "text-success", bg: "bg-success/10", border: "border-success/20" },
  maintenance: { label: "Maintenance", color: "text-warning", bg: "bg-warning/10", border: "border-warning/20" },
  idle: { label: "Idle", color: "text-muted-foreground", bg: "bg-muted", border: "border-border" },
};

const FleetPage = () => (
  <div className="space-y-6 max-w-[1600px]">
    <div className="flex items-end justify-between animate-fade-up">
      <div>
        <h1 className="text-[26px] font-extrabold text-foreground tracking-tight">Fleet Vehicles</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Vehicle registry, tyre allocation, and service status</p>
      </div>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {[
        { label: "Total Vehicles", value: MOCK_VEHICLES.length.toString(), icon: <Truck className="h-4 w-4" />, color: "text-primary", bg: "bg-primary/10" },
        { label: "Active", value: MOCK_VEHICLES.filter(v => v.status === "active").length.toString(), icon: <Gauge className="h-4 w-4" />, color: "text-success", bg: "bg-success/10" },
        { label: "In Maintenance", value: MOCK_VEHICLES.filter(v => v.status === "maintenance").length.toString(), icon: <Wrench className="h-4 w-4" />, color: "text-warning", bg: "bg-warning/10" },
        { label: "Idle", value: MOCK_VEHICLES.filter(v => v.status === "idle").length.toString(), icon: <AlertTriangle className="h-4 w-4" />, color: "text-muted-foreground", bg: "bg-muted" },
      ].map((c) => (
        <div key={c.label} className="glass-card p-4 flex items-center gap-3">
          <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center shrink-0", c.bg)}><span className={c.color}>{c.icon}</span></div>
          <div><p className="text-[22px] font-extrabold text-card-foreground leading-none">{c.value}</p><p className="text-[11px] text-muted-foreground font-medium mt-0.5">{c.label}</p></div>
        </div>
      ))}
    </div>
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <h3 className="font-semibold text-[15px]">Vehicle Registry</h3>
        <div className="relative w-64"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Search vehicles..." className="pl-9 h-9 text-sm bg-muted/50 border-border/50" /></div>
      </div>
      <table className="w-full text-sm"><thead><tr className="border-b bg-muted/30">
        <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Plate Number</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Fleet Code</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Type</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Model</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Driver</th>
        <th className="text-right py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Odometer</th>
        <th className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Positions</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Status</th>
      </tr></thead><tbody>
        {MOCK_VEHICLES.map((v) => { const s = statusCfg[v.status] || statusCfg.idle; return (
          <tr key={v.id} className="border-b border-border/20 hover:bg-muted/30 transition-colors cursor-pointer">
            <td className="py-3 px-4 font-semibold text-card-foreground">{v.plateNumber}</td>
            <td className="py-3 px-3 font-mono text-muted-foreground">{v.fleetCode}</td>
            <td className="py-3 px-3 text-card-foreground">{v.vehicleType}</td>
            <td className="py-3 px-3 text-muted-foreground">{v.model}</td>
            <td className="py-3 px-3 text-muted-foreground">{v.currentDriver || "—"}</td>
            <td className="py-3 px-3 text-right font-medium">{v.lastOdometer.toLocaleString()} km</td>
            <td className="py-3 px-3 text-center">{v.totalWheelPositions}</td>
            <td className="py-3 px-3"><span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border", s.color, s.bg, s.border)}>{s.label}</span></td>
          </tr>
        ); })}
      </tbody></table>
    </div>
  </div>
);

export default FleetPage;
