import { ClipboardCheck, Search, AlertTriangle, CheckCircle2, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const verifications = [
  { id: "VER-001", location: "Central Warehouse", scheduled: "2024-07-01", completed: "2024-07-02", expected: 65, found: 64, variance: -1, status: "completed" },
  { id: "VER-002", location: "Satellite Store - Depot A", scheduled: "2024-07-01", completed: null, expected: 27, found: null, variance: null, status: "overdue" },
  { id: "VER-003", location: "Scrap Yard - Central", scheduled: "2024-06-15", completed: "2024-06-16", expected: 45, found: 42, variance: -3, status: "variance_found" },
  { id: "VER-004", location: "Main Workshop", scheduled: "2024-07-15", completed: null, expected: 16, found: null, variance: null, status: "scheduled" },
];

const sts: Record<string, { label: string; color: string; bg: string; border: string }> = {
  scheduled: { label: "Scheduled", color: "text-primary", bg: "bg-primary/10", border: "border-primary/20" },
  overdue: { label: "Overdue", color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/20" },
  completed: { label: "Completed", color: "text-success", bg: "bg-success/10", border: "border-success/20" },
  variance_found: { label: "Variance Found", color: "text-warning", bg: "bg-warning/10", border: "border-warning/20" },
};

const VerificationPage = () => (
  <div className="space-y-6 max-w-[1600px]">
    <div className="flex items-end justify-between animate-fade-up">
      <div>
        <h1 className="text-[26px] font-extrabold text-foreground tracking-tight">Physical Verification</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Stock counts, variance detection, and reconciliation</p>
      </div>
      <Button size="sm"><ClipboardCheck className="h-4 w-4 mr-1.5" /> Start New Count</Button>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {[
        { label: "Completed", value: "2", icon: <CheckCircle2 className="h-4 w-4" />, color: "text-success", bg: "bg-success/10" },
        { label: "Overdue", value: "1", icon: <AlertTriangle className="h-4 w-4" />, color: "text-destructive", bg: "bg-destructive/10" },
        { label: "Scheduled", value: "1", icon: <Clock className="h-4 w-4" />, color: "text-primary", bg: "bg-primary/10" },
        { label: "Total Variance", value: "-4", icon: <AlertTriangle className="h-4 w-4" />, color: "text-warning", bg: "bg-warning/10" },
      ].map((c) => (
        <div key={c.label} className="glass-card p-4 flex items-center gap-3">
          <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center shrink-0", c.bg)}><span className={c.color}>{c.icon}</span></div>
          <div><p className="text-[22px] font-extrabold text-card-foreground leading-none">{c.value}</p><p className="text-[11px] text-muted-foreground font-medium mt-0.5">{c.label}</p></div>
        </div>
      ))}
    </div>
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-border/50"><h3 className="font-semibold text-[15px]">Verification Schedule</h3></div>
      <table className="w-full text-sm"><thead><tr className="border-b bg-muted/30">
        <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wider">ID</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Location</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Scheduled</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Completed</th>
        <th className="text-right py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Expected</th>
        <th className="text-right py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Found</th>
        <th className="text-right py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Variance</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Status</th>
      </tr></thead><tbody>
        {verifications.map((v) => { const s = sts[v.status]; return (
          <tr key={v.id} className="border-b border-border/20 hover:bg-muted/30 transition-colors cursor-pointer">
            <td className="py-3 px-4 font-mono font-semibold text-card-foreground">{v.id}</td>
            <td className="py-3 px-3 text-card-foreground">{v.location}</td>
            <td className="py-3 px-3 text-muted-foreground">{v.scheduled}</td>
            <td className="py-3 px-3 text-muted-foreground">{v.completed || "—"}</td>
            <td className="py-3 px-3 text-right font-medium">{v.expected}</td>
            <td className="py-3 px-3 text-right font-medium">{v.found ?? "—"}</td>
            <td className="py-3 px-3 text-right">{v.variance != null ? <span className={v.variance < 0 ? "font-bold text-destructive" : "text-success"}>{v.variance}</span> : "—"}</td>
            <td className="py-3 px-3"><span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border", s.color, s.bg, s.border)}>{s.label}</span></td>
          </tr>
        ); })}
      </tbody></table>
    </div>
  </div>
);

export default VerificationPage;
