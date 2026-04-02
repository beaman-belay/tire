import { MapPin, Satellite, Gauge, Route, AlertTriangle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const trips = [
  { vehicle: "KA-01-AB-1234", driver: "Abebe Kebede", route: "Addis - Adama Highway", distance: "124 km", duration: "2h 15m", events: 3, status: "completed" },
  { vehicle: "KA-01-CD-5678", driver: "Dawit Tadesse", route: "Hawassa - Shashemene", distance: "87 km", duration: "1h 40m", events: 1, status: "in_progress" },
  { vehicle: "KA-03-GH-3456", driver: "Girma Solomon", route: "Mekelle - Adigrat", distance: "156 km", duration: "3h 10m", events: 5, status: "completed" },
  { vehicle: "KA-04-IJ-7890", driver: "Henok Mesfin", route: "Bahir Dar - Gondar", distance: "178 km", duration: "3h 45m", events: 2, status: "in_progress" },
];

const TelematicsPage = () => (
  <div className="space-y-6 max-w-[1600px]">
    <div className="animate-fade-up">
      <h1 className="text-[26px] font-extrabold text-foreground tracking-tight">Telematics</h1>
      <p className="text-sm text-muted-foreground mt-0.5">GPS tracking, trip data, and route-performance integration</p>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {[
        { label: "Active Trips", value: "12", icon: <Route className="h-4 w-4" />, color: "text-primary", bg: "bg-primary/10" },
        { label: "Tracked Vehicles", value: "84", icon: <Satellite className="h-4 w-4" />, color: "text-success", bg: "bg-success/10" },
        { label: "Harsh Events Today", value: "18", icon: <AlertTriangle className="h-4 w-4" />, color: "text-warning", bg: "bg-warning/10" },
        { label: "Avg Speed", value: "52 km/h", icon: <Gauge className="h-4 w-4" />, color: "text-info", bg: "bg-info/10" },
      ].map((c) => (
        <div key={c.label} className="glass-card p-4 flex items-center gap-3">
          <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center shrink-0", c.bg)}><span className={c.color}>{c.icon}</span></div>
          <div><p className="text-[22px] font-extrabold text-card-foreground leading-none">{c.value}</p><p className="text-[11px] text-muted-foreground font-medium mt-0.5">{c.label}</p></div>
        </div>
      ))}
    </div>
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-border/50"><h3 className="font-semibold text-[15px]">Recent Trips</h3></div>
      <table className="w-full text-sm"><thead><tr className="border-b bg-muted/30">
        <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Vehicle</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Driver</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Route</th>
        <th className="text-right py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Distance</th>
        <th className="text-right py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Duration</th>
        <th className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Events</th>
        <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Status</th>
      </tr></thead><tbody>
        {trips.map((t) => (
          <tr key={t.vehicle} className="border-b border-border/20 hover:bg-muted/30 transition-colors cursor-pointer">
            <td className="py-3 px-4 font-semibold text-card-foreground">{t.vehicle}</td>
            <td className="py-3 px-3 text-muted-foreground">{t.driver}</td>
            <td className="py-3 px-3 text-card-foreground">{t.route}</td>
            <td className="py-3 px-3 text-right font-medium">{t.distance}</td>
            <td className="py-3 px-3 text-right text-muted-foreground">{t.duration}</td>
            <td className="py-3 px-3 text-center">{t.events > 3 ? <span className="font-bold text-warning">{t.events}</span> : t.events}</td>
            <td className="py-3 px-3"><span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border", t.status === "in_progress" ? "text-info bg-info/10 border-info/20" : "text-success bg-success/10 border-success/20")}>{t.status.replace("_", " ")}</span></td>
          </tr>
        ))}
      </tbody></table>
    </div>
  </div>
);

export default TelematicsPage;
