import { Recycle, Search, Plus, Wrench, CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const repairs = [
  { id: "RPR-001", serial: "TYR-2024-0005", brand: "Goodyear KMAX S", type: "Puncture Repair", vendor: "Internal Workshop", status: "in_progress", date: "2024-07-18" },
  { id: "RPR-002", serial: "TYR-2024-0008", brand: "Michelin XZA3", type: "Retread", vendor: "Ethio Retread Co.", status: "completed", date: "2024-07-10" },
  { id: "RPR-003", serial: "TYR-2024-0013", brand: "Pirelli TH:01", type: "Sidewall Patch", vendor: "Internal Workshop", status: "rejected", date: "2024-07-20" },
  { id: "RPR-004", serial: "TYR-2024-0004", brand: "Continental HDR2+", type: "Puncture Repair", vendor: "Internal Workshop", status: "pending_approval", date: "2024-07-22" },
];

const sts: Record<string, { label: string; color: string; bg: string; border: string }> = {
  pending_approval: { label: "Pending", color: "text-warning", bg: "bg-warning/10", border: "border-warning/20" },
  in_progress: { label: "In Progress", color: "text-info", bg: "bg-info/10", border: "border-info/20" },
  completed: { label: "Completed", color: "text-success", bg: "bg-success/10", border: "border-success/20" },
  rejected: { label: "Rejected", color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/20" },
};

const RemovalRepairPage = () => (
  <div className="space-y-6 max-w-[1600px]">
    <div className="flex items-end justify-between animate-fade-up">
      <div>
        <h1 className="text-[26px] font-extrabold text-foreground tracking-tight">Removal & Repair</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Repair orders, reuse governance, and retread tracking</p>
      </div>
      <Button size="sm"><Plus className="h-4 w-4 mr-1.5" /> New Repair Order</Button>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {[
        { label: "Active Repairs", value: "8", icon: <Wrench className="h-4 w-4" />, color: "text-info", bg: "bg-info/10" },
        { label: "Pending Approval", value: "3", icon: <Clock className="h-4 w-4" />, color: "text-warning", bg: "bg-warning/10" },
        { label: "Reuse Approved", value: "12", icon: <CheckCircle2 className="h-4 w-4" />, color: "text-success", bg: "bg-success/10" },
        { label: "Rejected", value: "5", icon: <AlertTriangle className="h-4 w-4" />, color: "text-destructive", bg: "bg-destructive/10" },
      ].map((c) => (
        <div key={c.label} className="glass-card p-4 flex items-center gap-3">
          <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center shrink-0", c.bg)}><span className={c.color}>{c.icon}</span></div>
          <div><p className="text-[22px] font-extrabold text-card-foreground leading-none">{c.value}</p><p className="text-[11px] text-muted-foreground font-medium mt-0.5">{c.label}</p></div>
        </div>
      ))}
    </div>
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <h3 className="font-semibold text-[15px]">Repair Orders</h3>
        <div className="relative w-64"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Search repairs..." className="pl-9 h-9 text-sm bg-muted/50 border-border/50" /></div>
      </div>
      <table className="w-full text-sm"><thead><tr className="border-b bg-muted/30">
        <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Order ID</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Tyre Serial</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Brand</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Repair Type</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Vendor</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Date</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Status</th>
      </tr></thead><tbody>
        {repairs.map((r) => { const s = sts[r.status]; return (
          <tr key={r.id} className="border-b border-border/20 hover:bg-muted/30 transition-colors cursor-pointer">
            <td className="py-3 px-4 font-mono font-semibold text-card-foreground">{r.id}</td>
            <td className="py-3 px-3 font-mono text-card-foreground">{r.serial}</td>
            <td className="py-3 px-3 text-muted-foreground">{r.brand}</td>
            <td className="py-3 px-3 text-card-foreground">{r.type}</td>
            <td className="py-3 px-3 text-muted-foreground">{r.vendor}</td>
            <td className="py-3 px-3 text-muted-foreground">{r.date}</td>
            <td className="py-3 px-3"><span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border", s.color, s.bg, s.border)}>{s.label}</span></td>
          </tr>
        ); })}
      </tbody></table>
    </div>
  </div>
);

export default RemovalRepairPage;
