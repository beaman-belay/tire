import { ShieldCheck, Users, Lock, Key, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

const roles = [
  { name: "Super Admin", users: 1, permissions: "Full access" },
  { name: "System Admin", users: 2, permissions: "System configuration, user management" },
  { name: "Storekeeper", users: 4, permissions: "Receive, issue, transfer, count stock" },
  { name: "Technician", users: 6, permissions: "Install, remove tyres" },
  { name: "Inspector", users: 3, permissions: "Inspect, classify damage, recommend" },
  { name: "Supervisor", users: 3, permissions: "Approve overrides, verify operations" },
  { name: "Fleet Analyst", users: 2, permissions: "View dashboards, reports, analytics" },
  { name: "Finance Reviewer", users: 2, permissions: "Cost analysis, write-offs, recoveries" },
  { name: "Audit Reviewer", users: 2, permissions: "View audit trail, read-only all modules" },
  { name: "Executive Viewer", users: 3, permissions: "Executive dashboards only" },
];

const RBACPage = () => (
  <div className="space-y-6 max-w-[1600px]">
    <div className="animate-fade-up">
      <h1 className="text-[26px] font-extrabold text-foreground tracking-tight">RBAC Admin</h1>
      <p className="text-sm text-muted-foreground mt-0.5">Role-based access control and user management</p>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {[
        { label: "Total Users", value: "28", icon: <Users className="h-4 w-4" />, color: "text-primary", bg: "bg-primary/10" },
        { label: "Roles Defined", value: roles.length.toString(), icon: <ShieldCheck className="h-4 w-4" />, color: "text-info", bg: "bg-info/10" },
        { label: "Permissions", value: "42", icon: <Lock className="h-4 w-4" />, color: "text-warning", bg: "bg-warning/10" },
        { label: "Active Sessions", value: "12", icon: <Key className="h-4 w-4" />, color: "text-success", bg: "bg-success/10" },
      ].map((c) => (
        <div key={c.label} className="glass-card p-4 flex items-center gap-3">
          <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center shrink-0", c.bg)}><span className={c.color}>{c.icon}</span></div>
          <div><p className="text-[22px] font-extrabold text-card-foreground leading-none">{c.value}</p><p className="text-[11px] text-muted-foreground font-medium mt-0.5">{c.label}</p></div>
        </div>
      ))}
    </div>
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <h3 className="font-semibold text-[15px]">System Roles</h3>
        <Button size="sm" variant="outline"><ShieldCheck className="h-4 w-4 mr-1.5" /> Add Role</Button>
      </div>
      <table className="w-full text-sm"><thead><tr className="border-b bg-muted/30">
        <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Role</th>
        <th className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Users</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Permissions Summary</th>
      </tr></thead><tbody>
        {roles.map((r) => (
          <tr key={r.name} className="border-b border-border/20 hover:bg-muted/30 transition-colors cursor-pointer">
            <td className="py-3 px-4 font-semibold text-card-foreground">{r.name}</td>
            <td className="py-3 px-3 text-center font-medium">{r.users}</td>
            <td className="py-3 px-3 text-muted-foreground">{r.permissions}</td>
          </tr>
        ))}
      </tbody></table>
    </div>
  </div>
);

export default RBACPage;
