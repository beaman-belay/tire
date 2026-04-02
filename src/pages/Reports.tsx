import { FileBarChart, Download, BarChart3, TrendingUp, CircleDot, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const reports = [
  { name: "Monthly Tyre Consumption Report", type: "Operational", lastGenerated: "2024-07-01", format: "PDF" },
  { name: "Brand Performance Analysis", type: "Analytical", lastGenerated: "2024-06-30", format: "Excel" },
  { name: "Route Cost Per KM Report", type: "Financial", lastGenerated: "2024-06-28", format: "PDF" },
  { name: "Scrap Variance Report", type: "Audit", lastGenerated: "2024-06-25", format: "PDF" },
  { name: "Driver Accountability Summary", type: "Operational", lastGenerated: "2024-06-20", format: "Excel" },
  { name: "Stock Count Reconciliation", type: "Audit", lastGenerated: "2024-06-15", format: "PDF" },
  { name: "Fleet Tyre Health Overview", type: "Analytical", lastGenerated: "2024-07-05", format: "PDF" },
];

const typeCfg: Record<string, { color: string; bg: string; border: string }> = {
  Operational: { color: "text-primary", bg: "bg-primary/10", border: "border-primary/20" },
  Analytical: { color: "text-info", bg: "bg-info/10", border: "border-info/20" },
  Financial: { color: "text-success", bg: "bg-success/10", border: "border-success/20" },
  Audit: { color: "text-warning", bg: "bg-warning/10", border: "border-warning/20" },
};

const ReportsPage = () => (
  <div className="space-y-6 max-w-[1600px]">
    <div className="animate-fade-up">
      <h1 className="text-[26px] font-extrabold text-foreground tracking-tight">Reports</h1>
      <p className="text-sm text-muted-foreground mt-0.5">Operational, analytical, financial, and audit reports</p>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {[
        { label: "Available Reports", value: reports.length.toString(), icon: <FileBarChart className="h-4 w-4" />, color: "text-primary", bg: "bg-primary/10" },
        { label: "Generated This Month", value: "12", icon: <BarChart3 className="h-4 w-4" />, color: "text-info", bg: "bg-info/10" },
        { label: "Tyre KPIs Tracked", value: "24", icon: <TrendingUp className="h-4 w-4" />, color: "text-success", bg: "bg-success/10" },
        { label: "Fleet Coverage", value: "100%", icon: <Truck className="h-4 w-4" />, color: "text-primary", bg: "bg-primary/10" },
      ].map((c) => (
        <div key={c.label} className="glass-card p-4 flex items-center gap-3">
          <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center shrink-0", c.bg)}><span className={c.color}>{c.icon}</span></div>
          <div><p className="text-[22px] font-extrabold text-card-foreground leading-none">{c.value}</p><p className="text-[11px] text-muted-foreground font-medium mt-0.5">{c.label}</p></div>
        </div>
      ))}
    </div>
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-border/50"><h3 className="font-semibold text-[15px]">Report Library</h3></div>
      <div className="divide-y divide-border/30">
        {reports.map((r) => { const t = typeCfg[r.type]; return (
          <div key={r.name} className="flex items-center justify-between p-4 hover:bg-muted/20 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className={cn("h-9 w-9 rounded-lg flex items-center justify-center", t.bg)}><FileBarChart className={cn("h-4 w-4", t.color)} /></div>
              <div>
                <p className="font-semibold text-card-foreground text-sm">{r.name}</p>
                <p className="text-[11px] text-muted-foreground">Last generated: {r.lastGenerated} · {r.format}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border", t.color, t.bg, t.border)}>{r.type}</span>
              <Button variant="ghost" size="sm"><Download className="h-3.5 w-3.5" /></Button>
            </div>
          </div>
        ); })}
      </div>
    </div>
  </div>
);

export default ReportsPage;
