import {
  CircleDot,
  Truck,
  AlertTriangle,
  ClipboardCheck,
  TrendingUp,
  TrendingDown,
  Activity,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { AnomalyAlerts } from "@/components/dashboard/AnomalyAlerts";
import { TyreConsumptionChart, TyreLifecyclePie } from "@/components/dashboard/TyreCharts";
import { FleetOverview } from "@/components/dashboard/FleetOverview";
import { RecentActivity } from "@/components/dashboard/RecentActivity";

const Dashboard = () => {
  return (
    <div className="space-y-6 max-w-[1600px]">
      {/* Page header */}
      <div className="flex items-end justify-between animate-fade-up">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="h-2 w-2 rounded-full bg-success pulse-dot" />
            <span className="text-[11px] font-semibold text-success uppercase tracking-wider">System Online</span>
          </div>
          <h1 className="text-[26px] font-extrabold text-foreground tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Tyre lifecycle control & fleet intelligence — <span className="font-medium text-foreground/70">April 2, 2026</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted/80 border border-border/60">
            <Activity className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-medium text-muted-foreground">Live Monitoring</span>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Tyres in System"
          value="1,566"
          change="+24 this month"
          changeType="neutral"
          icon={<CircleDot className="h-5 w-5 text-primary icon-glow-primary" />}
          colorScheme="primary"
          delay={1}
        />
        <StatCard
          title="Active Fleet Vehicles"
          value="87"
          change="3 in maintenance"
          changeType="negative"
          icon={<Truck className="h-5 w-5 text-info" />}
          colorScheme="info"
          delay={2}
        />
        <StatCard
          title="Pending Approvals"
          value="12"
          change="↑ 4 from yesterday"
          changeType="negative"
          icon={<ClipboardCheck className="h-5 w-5 text-warning icon-glow-warning" />}
          colorScheme="warning"
          delay={3}
        />
        <StatCard
          title="Anomalies Detected"
          value="5"
          change="2 critical alerts"
          changeType="negative"
          icon={<AlertTriangle className="h-5 w-5 text-destructive icon-glow-destructive" />}
          colorScheme="destructive"
          delay={4}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TyreConsumptionChart />
        <TyreLifecyclePie />
      </div>

      {/* Bottom row: 3-column */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <AnomalyAlerts />
        <FleetOverview />
        <RecentActivity />
      </div>
    </div>
  );
};

export default Dashboard;
