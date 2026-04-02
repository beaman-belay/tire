import { BarChart3, Search, User, Clock, Eye, FileText } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const events = [
  { id: "AUD-0451", actor: "Storekeeper A", action: "Received stock", entity: "TYR-2024-0014", detail: "Batch BAT-2024-08 — 18 units received at Central Warehouse", timestamp: "2024-07-20 09:15:00" },
  { id: "AUD-0450", actor: "Tekle W.", action: "Installed tyre", entity: "TYR-2024-0002", detail: "Installed on KA-01-AB-1234 at Left Front (Steer) — ODO: 100,000 km", timestamp: "2024-07-19 14:30:00" },
  { id: "AUD-0449", actor: "Supervisor A", action: "Approved scrap", entity: "TYR-2024-0007", detail: "Approved for scrap — casing damage beyond repair, 3rd repair cycle", timestamp: "2024-07-19 11:00:00" },
  { id: "AUD-0448", actor: "Inspector B", action: "Completed inspection", entity: "TYR-2024-0004", detail: "Result: Repairable — tread depth 4mm, uneven wear, alignment issue suspected", timestamp: "2024-07-18 16:45:00" },
  { id: "AUD-0447", actor: "System", action: "Anomaly detected", entity: "KA-01-AB-1234", detail: "4 tyre replacements in 30 days — exceeds threshold of 2", timestamp: "2024-07-18 08:00:00" },
  { id: "AUD-0446", actor: "Storekeeper A", action: "Stock transfer", entity: "TYR-2024-0006", detail: "Transferred from Central Warehouse to Satellite Store - Depot A", timestamp: "2024-07-17 10:30:00" },
];

const AuditTrailPage = () => (
  <div className="space-y-6 max-w-[1600px]">
    <div className="animate-fade-up">
      <h1 className="text-[26px] font-extrabold text-foreground tracking-tight">Audit Trail</h1>
      <p className="text-sm text-muted-foreground mt-0.5">Immutable event log — who did what, when, and why</p>
    </div>
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <h3 className="font-semibold text-[15px]">Event Log</h3>
        <div className="relative w-72"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Search events, actors, entities..." className="pl-9 h-9 text-sm bg-muted/50 border-border/50" /></div>
      </div>
      <div className="divide-y divide-border/30">
        {events.map((e) => (
          <div key={e.id} className="flex items-start gap-3 p-4 hover:bg-muted/20 transition-colors">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
              <User className="h-3.5 w-3.5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-sm text-card-foreground">{e.actor}</span>
                <span className="text-sm text-muted-foreground">{e.action}</span>
                <span className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded text-card-foreground">{e.entity}</span>
              </div>
              <p className="text-[12px] text-muted-foreground mt-0.5">{e.detail}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[11px] text-muted-foreground font-mono">{e.id}</p>
              <p className="text-[10px] text-muted-foreground/60 mt-0.5">{e.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default AuditTrailPage;
