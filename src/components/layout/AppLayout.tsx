import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CircleDot,
  Truck,
  Package,
  Wrench,
  ClipboardCheck,
  AlertTriangle,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Bell,
  Search,
  User,
  LogOut,
  ShieldCheck,
  Recycle,
  FileBarChart,
  MapPin,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface NavItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
  badgeColor?: string;
}

const navSections: { title: string; items: NavItem[] }[] = [
  {
    title: "Overview",
    items: [
      { key: "/", label: "Dashboard", icon: <LayoutDashboard className="h-[18px] w-[18px]" /> },
    ],
  },
  {
    title: "Tyre Lifecycle",
    items: [
      { key: "/procurement", label: "Procurement", icon: <Package className="h-[18px] w-[18px]" /> },
      { key: "/inventory", label: "Inventory", icon: <CircleDot className="h-[18px] w-[18px]" /> },
      { key: "/installation", label: "Installation", icon: <Wrench className="h-[18px] w-[18px]" /> },
      { key: "/removal", label: "Removal & Repair", icon: <Recycle className="h-[18px] w-[18px]" /> },
      { key: "/scrap", label: "Scrap & Disposal", icon: <AlertTriangle className="h-[18px] w-[18px]" /> },
    ],
  },
  {
    title: "Fleet & Tracking",
    items: [
      { key: "/fleet", label: "Fleet Vehicles", icon: <Truck className="h-[18px] w-[18px]" /> },
      { key: "/telematics", label: "Telematics", icon: <MapPin className="h-[18px] w-[18px]" /> },
    ],
  },
  {
    title: "Audit & Control",
    items: [
      { key: "/verification", label: "Physical Verification", icon: <ClipboardCheck className="h-[18px] w-[18px]" />, badge: 3, badgeColor: "bg-warning" },
      { key: "/anomalies", label: "Anomaly Detection", icon: <AlertTriangle className="h-[18px] w-[18px]" />, badge: 5, badgeColor: "bg-destructive" },
      { key: "/reports", label: "Reports", icon: <FileBarChart className="h-[18px] w-[18px]" /> },
      { key: "/audit-trail", label: "Audit Trail", icon: <BarChart3 className="h-[18px] w-[18px]" /> },
    ],
  },
  {
    title: "Administration",
    items: [
      { key: "/rbac", label: "RBAC Admin", icon: <ShieldCheck className="h-[18px] w-[18px]" /> },
      { key: "/settings", label: "Settings", icon: <Settings className="h-[18px] w-[18px]" /> },
    ],
  },
];

export const AppLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          "flex flex-col sidebar-gradient border-r border-sidebar-border transition-all duration-300 ease-in-out shrink-0 relative",
          collapsed ? "w-[68px]" : "w-[260px]"
        )}
      >
        {/* Subtle top glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

        {/* Logo */}
        <div className={cn("flex items-center gap-3 h-[68px] border-b border-sidebar-border shrink-0", collapsed ? "px-3 justify-center" : "px-5")}>
          <div className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0 relative" style={{ background: 'var(--gradient-primary)' }}>
            <CircleDot className="h-5 w-5 text-primary-foreground" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden animate-slide-in-left">
              <p className="font-bold text-[15px] text-sidebar-accent-foreground tracking-tight leading-tight">TyreTrack</p>
              <p className="text-[11px] text-sidebar-foreground/50 leading-tight font-medium">Fleet Intelligence Platform</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5 scrollbar-thin">
          {navSections.map((section) => (
            <div key={section.title}>
              {!collapsed && (
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-sidebar-foreground/30 px-3 mb-2">
                  {section.title}
                </p>
              )}
              {collapsed && <div className="h-px bg-sidebar-border/50 mx-2 mb-2" />}
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const active = location.pathname === item.key;
                  return (
                    <button
                      key={item.key}
                      onClick={() => navigate(item.key)}
                      className={cn(
                        "w-full flex items-center gap-3 rounded-lg text-[13px] font-medium transition-all duration-200 group relative",
                        collapsed ? "px-3 py-2.5 justify-center" : "px-3 py-2.5",
                        active
                          ? "sidebar-nav-active text-primary-foreground"
                          : "text-sidebar-foreground/70 hover:text-sidebar-accent-foreground hover:bg-sidebar-accent/50"
                      )}
                      title={collapsed ? item.label : undefined}
                    >
                      <span className={cn(
                        "transition-colors duration-200 shrink-0",
                        active ? "text-primary icon-glow-primary" : "text-sidebar-foreground/50 group-hover:text-sidebar-accent-foreground"
                      )}>
                        {item.icon}
                      </span>
                      {!collapsed && (
                        <span className="flex-1 text-left truncate">{item.label}</span>
                      )}
                      {!collapsed && item.badge && (
                        <span className={cn(
                          "h-[18px] min-w-[18px] rounded-full text-[10px] font-bold flex items-center justify-center text-primary-foreground px-1",
                          item.badgeColor || "bg-primary"
                        )}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Collapse toggle */}
        <div className="border-t border-sidebar-border p-3">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center py-2 rounded-lg text-sidebar-foreground/40 hover:text-sidebar-accent-foreground hover:bg-sidebar-accent/50 transition-all duration-200"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-[68px] glass-header flex items-center justify-between px-6 shrink-0 z-10">
          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
              <Input
                placeholder="Search tyres, vehicles, serials..."
                className="pl-10 w-80 h-10 bg-muted/60 border-border/50 rounded-lg focus:bg-card focus:border-primary/30 transition-all duration-200 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            {/* Notification bell */}
            <Button variant="ghost" size="icon" className="relative h-10 w-10 rounded-lg hover:bg-muted">
              <Bell className="h-[18px] w-[18px] text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 h-[18px] min-w-[18px] rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center px-1 pulse-dot">
                3
              </span>
            </Button>

            <div className="w-px h-8 bg-border mx-2" />

            {/* User dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-3 px-3 h-10 rounded-lg hover:bg-muted">
                  <div className="h-8 w-8 rounded-lg flex items-center justify-center relative overflow-hidden" style={{ background: 'var(--gradient-primary)' }}>
                    <span className="text-xs font-bold text-primary-foreground relative z-10">A</span>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                  </div>
                  <div className="text-left hidden sm:block">
                    <p className="text-sm font-semibold text-foreground leading-tight">Admin User</p>
                    <p className="text-[11px] text-muted-foreground leading-tight">Tyre Operations</p>
                  </div>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground hidden sm:block" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52 p-1.5">
                <DropdownMenuItem className="rounded-md py-2">
                  <User className="h-4 w-4 mr-2.5" /> My Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-md py-2">
                  <Settings className="h-4 w-4 mr-2.5" /> Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="rounded-md py-2 text-destructive focus:text-destructive">
                  <LogOut className="h-4 w-4 mr-2.5" /> Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
