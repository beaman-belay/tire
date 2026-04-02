import { Trash2, Search, AlertTriangle, CheckCircle2, Clock, Eye, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const scrapItems = [
  { serial: "TYR-2024-0007", brand: "Bridgestone R168", reason: "Casing damage beyond repair", location: "Scrap Yard - Central", approvedBy: "Supervisor B", date: "2024-06-20", disposal: "pending" },
  { serial: "TYR-2023-0412", brand: "Goodyear KMAX D", reason: "Burst — sidewall failure", location: "Scrap Yard - Central", approvedBy: "Supervisor A", date: "2024-06-10", disposal: "disposed" },
  { serial: "TYR-2023-0389", brand: "Michelin XZA3", reason: "Excessive wear — 4th cycle", location: "Scrap Yard - Central", approvedBy: "Supervisor A", date: "2024-05-28", disposal: "pending" },
  { serial: "TYR-2024-0013", brand: "Pirelli TH:01", reason: "Overheating damage", location: "Main Workshop", approvedBy: null, date: "2024-07-20", disposal: "pending_approval" },
];

const ScrapPage = () => (
  <div className="space-y-6 max-w-[1600px]">
    <div className="flex items-end justify-between animate-fade-up">
      <div>
        <h1 className="text-[26px] font-extrabold text-foreground tracking-tight">Scrap & Disposal</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Controlled scrap tracking from approval to final disposal</p>
      </div>
      <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1.5" /> Export Scrap Report</Button>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {[
        { label: "In Scrap Yard", value: "42", icon: <Trash2 className="h-4 w-4" />, color: "text-destructive", bg: "bg-destructive/10" },
        { label: "Pending Approval", value: "3", icon: <Clock className="h-4 w-4" />, color: "text-warning", bg: "bg-warning/10" },
        { label: "Disposed This Month", value: "8", icon: <CheckCircle2 className="h-4 w-4" />, color: "text-success", bg: "bg-success/10" },
        { label: "Count Variance", value: "2", icon: <AlertTriangle className="h-4 w-4" />, color: "text-destructive", bg: "bg-destructive/10" },
      ].map((c) => (
        <div key={c.label} className="glass-card p-4 flex items-center gap-3">
          <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center shrink-0", c.bg)}><span className={c.color}>{c.icon}</span></div>
          <div><p className="text-[22px] font-extrabold text-card-foreground leading-none">{c.value}</p><p className="text-[11px] text-muted-foreground font-medium mt-0.5">{c.label}</p></div>
        </div>
      ))}
    </div>
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-border/50"><h3 className="font-semibold text-[15px]">Scrap Registry</h3></div>
      <table className="w-full text-sm"><thead><tr className="border-b bg-muted/30">
        <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Serial</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Brand</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Reason</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Location</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Approved By</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Disposal</th>
      </tr></thead><tbody>
        {scrapItems.map((s) => (
          <tr key={s.serial} className="border-b border-border/20 hover:bg-muted/30 transition-colors cursor-pointer">
            <td className="py-3 px-4 font-mono font-semibold text-card-foreground">{s.serial}</td>
            <td className="py-3 px-3 text-muted-foreground">{s.brand}</td>
            <td className="py-3 px-3 text-card-foreground">{s.reason}</td>
            <td className="py-3 px-3 text-muted-foreground">{s.location}</td>
            <td className="py-3 px-3 text-muted-foreground">{s.approvedBy || "—"}</td>
            <td className="py-3 px-3"><span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border", s.disposal === "disposed" ? "text-success bg-success/10 border-success/20" : s.disposal === "pending_approval" ? "text-warning bg-warning/10 border-warning/20" : "text-info bg-info/10 border-info/20")}>{s.disposal.replace("_", " ")}</span></td>
          </tr>
        ))}
      </tbody></table>
    </div>
  </div>
);

export default ScrapPage;
