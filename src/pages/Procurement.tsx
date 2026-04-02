import { Package, Plus, Search, Filter, Download, ShoppingCart, FileText, CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const orders = [
  { id: "PO-2024-0012", vendor: "Bridgestone East Africa", items: "24x R194 315/80R22.5", total: "ETB 1,404,000", date: "2024-06-15", status: "delivered" },
  { id: "PO-2024-0015", vendor: "Michelin Ethiopia", items: "12x XZA3 315/80R22.5", total: "ETB 864,000", date: "2024-07-01", status: "in_transit" },
  { id: "PO-2024-0018", vendor: "Continental Distributors", items: "18x HDR2+ 295/80R22.5", total: "ETB 1,116,000", date: "2024-07-10", status: "pending_approval" },
  { id: "PO-2024-0020", vendor: "Goodyear Supply Co.", items: "30x KMAX S 315/80R22.5", total: "ETB 1,650,000", date: "2024-07-15", status: "draft" },
  { id: "PO-2024-0022", vendor: "Pirelli Africa Ltd.", items: "10x TH:01 295/80R22.5", total: "ETB 675,000", date: "2024-07-20", status: "approved" },
];

const statusCfg: Record<string, { label: string; color: string; bg: string; border: string }> = {
  draft: { label: "Draft", color: "text-muted-foreground", bg: "bg-muted", border: "border-border" },
  pending_approval: { label: "Pending Approval", color: "text-warning", bg: "bg-warning/10", border: "border-warning/20" },
  approved: { label: "Approved", color: "text-primary", bg: "bg-primary/10", border: "border-primary/20" },
  in_transit: { label: "In Transit", color: "text-info", bg: "bg-info/10", border: "border-info/20" },
  delivered: { label: "Delivered", color: "text-success", bg: "bg-success/10", border: "border-success/20" },
};

const ProcurementPage = () => (
  <div className="space-y-6 max-w-[1600px]">
    <div className="flex items-end justify-between animate-fade-up">
      <div>
        <h1 className="text-[26px] font-extrabold text-foreground tracking-tight">Procurement</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Purchase orders, vendor management, and stock onboarding</p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1.5" /> Export</Button>
        <Button size="sm"><Plus className="h-4 w-4 mr-1.5" /> New Purchase Order</Button>
      </div>
    </div>

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {[
        { label: "Total Orders", value: "47", icon: <ShoppingCart className="h-4 w-4" />, color: "text-primary", bg: "bg-primary/10" },
        { label: "Pending Approval", value: "5", icon: <Clock className="h-4 w-4" />, color: "text-warning", bg: "bg-warning/10" },
        { label: "In Transit", value: "3", icon: <Package className="h-4 w-4" />, color: "text-info", bg: "bg-info/10" },
        { label: "YTD Spend", value: "ETB 12.4M", icon: <FileText className="h-4 w-4" />, color: "text-success", bg: "bg-success/10" },
      ].map((c) => (
        <div key={c.label} className="glass-card p-4 flex items-center gap-3">
          <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center shrink-0", c.bg)}><span className={c.color}>{c.icon}</span></div>
          <div><p className="text-[22px] font-extrabold text-card-foreground leading-none">{c.value}</p><p className="text-[11px] text-muted-foreground font-medium mt-0.5">{c.label}</p></div>
        </div>
      ))}
    </div>

    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <h3 className="font-semibold text-[15px]">Purchase Orders</h3>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search orders..." className="pl-9 h-9 text-sm bg-muted/50 border-border/50" />
        </div>
      </div>
      <table className="w-full text-sm">
        <thead><tr className="border-b bg-muted/30">
          <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wider">PO Number</th>
          <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Vendor</th>
          <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Items</th>
          <th className="text-right py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Total</th>
          <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Date</th>
          <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Status</th>
        </tr></thead>
        <tbody>
          {orders.map((o) => {
            const s = statusCfg[o.status];
            return (
              <tr key={o.id} className="border-b border-border/20 hover:bg-muted/30 transition-colors cursor-pointer">
                <td className="py-3 px-4 font-mono font-semibold text-card-foreground">{o.id}</td>
                <td className="py-3 px-3 font-medium text-card-foreground">{o.vendor}</td>
                <td className="py-3 px-3 text-muted-foreground">{o.items}</td>
                <td className="py-3 px-3 text-right font-semibold text-card-foreground">{o.total}</td>
                <td className="py-3 px-3 text-muted-foreground">{o.date}</td>
                <td className="py-3 px-3"><span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border", s.color, s.bg, s.border)}>{s.label}</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);

export default ProcurementPage;
