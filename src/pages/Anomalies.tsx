import { AlertTriangle, Shield, Search, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

const anomalies = [
  { id: "ANM-001", type: "Scrap Variance", severity: "critical", description: "42 tyres missing between scrap records and physical count at Depot A", detected: "2024-07-20", entity: "Scrap Yard - Central", status: "open" },
  { id: "ANM-002", type: "Inner Tube Anomaly", severity: "critical", description: "Issue rate exceeds consumption pattern — possible theft exposure", detected: "2024-07-19", entity: "Satellite Store - Depot A", status: "investigating" },
  { id: "ANM-003", type: "Unapproved Reuse", severity: "warning", description: "3 tyres reused from scrap pile without supervisor approval", detected: "2024-07-18", entity: "Site C Workshop", status: "open" },
  { id: "ANM-004", type: "Repeated Replacement", severity: "warning", description: "Vehicle KA-01-AB-1234 had 4 tyre replacements in 30 days", detected: "2024-07-15", entity: "KA-01-AB-1234", status: "resolved" },
  { id: "ANM-005", type: "Low Mileage Failure", severity: "info", description: "Tyre TYR-2024-0009 failed at 12,000 km — below 25,000 km threshold", detected: "2024-07-14", entity: "TYR-2024-0009", status: "open" },
];

const sevCfg: Record<string, { color: string; bg: string; border: string }> = {
  critical: { color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/20" },
  warning: { color: "text-warning", bg: "bg-warning/10", border: "border-warning/20" },
  info: { color: "text-info", bg: "bg-info/10", border: "border-info/20" },
};

const stsCfg: Record<string, { color: string; bg: string; border: string }> = {
  open: { color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/20" },
  investigating: { color: "text-warning", bg: "bg-warning/10", border: "border-warning/20" },
  resolved: { color: "text-success", bg: "bg-success/10", border: "border-success/20" },
};

const AnomaliesPage = () => (
  <div className="space-y-6 max-w-[1600px]">
    <div className="animate-fade-up">
      <h1 className="text-[26px] font-extrabold text-foreground tracking-tight">Anomaly Detection</h1>
      <p className="text-sm text-muted-foreground mt-0.5">Rules engine alerts for suspicious and abnormal patterns</p>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
      {[
        { label: "Open Anomalies", value: "3", icon: <AlertTriangle className="h-4 w-4" />, color: "text-destructive", bg: "bg-destructive/10" },
        { label: "Investigating", value: "1", icon: <Eye className="h-4 w-4" />, color: "text-warning", bg: "bg-warning/10" },
        { label: "Resolved This Month", value: "7", icon: <Shield className="h-4 w-4" />, color: "text-success", bg: "bg-success/10" },
      ].map((c) => (
        <div key={c.label} className="glass-card p-4 flex items-center gap-3">
          <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center shrink-0", c.bg)}><span className={c.color}>{c.icon}</span></div>
          <div><p className="text-[22px] font-extrabold text-card-foreground leading-none">{c.value}</p><p className="text-[11px] text-muted-foreground font-medium mt-0.5">{c.label}</p></div>
        </div>
      ))}
    </div>
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-border/50"><h3 className="font-semibold text-[15px]">Detected Anomalies</h3></div>
      <table className="w-full text-sm"><thead><tr className="border-b bg-muted/30">
        <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wider">ID</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Type</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Severity</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Description</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Entity</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Detected</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Status</th>
      </tr></thead><tbody>
        {anomalies.map((a) => { const sv = sevCfg[a.severity]; const st = stsCfg[a.status]; return (
          <tr key={a.id} className="border-b border-border/20 hover:bg-muted/30 transition-colors cursor-pointer">
            <td className="py-3 px-4 font-mono font-semibold text-card-foreground">{a.id}</td>
            <td className="py-3 px-3 font-medium text-card-foreground">{a.type}</td>
            <td className="py-3 px-3"><span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border", sv.color, sv.bg, sv.border)}>{a.severity}</span></td>
            <td className="py-3 px-3 text-muted-foreground max-w-xs truncate">{a.description}</td>
            <td className="py-3 px-3 font-mono text-muted-foreground text-[12px]">{a.entity}</td>
            <td className="py-3 px-3 text-muted-foreground">{a.detected}</td>
            <td className="py-3 px-3"><span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border", st.color, st.bg, st.border)}>{a.status}</span></td>
          </tr>
        ); })}
      </tbody></table>
    </div>
  </div>
);

export default AnomaliesPage;
