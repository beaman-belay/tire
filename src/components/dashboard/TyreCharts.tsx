import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
  Legend,
} from "recharts";

const consumptionData = [
  { month: "Jan", issued: 120, scrapped: 45, repaired: 30 },
  { month: "Feb", issued: 95, scrapped: 38, repaired: 25 },
  { month: "Mar", issued: 140, scrapped: 52, repaired: 40 },
  { month: "Apr", issued: 110, scrapped: 41, repaired: 35 },
  { month: "May", issued: 130, scrapped: 48, repaired: 28 },
  { month: "Jun", issued: 105, scrapped: 36, repaired: 32 },
];

const lifecycleData = [
  { name: "In Service", value: 842, color: "hsl(217, 91%, 60%)" },
  { name: "In Stock", value: 356, color: "hsl(162, 63%, 41%)" },
  { name: "Under Repair", value: 89, color: "hsl(38, 92%, 50%)" },
  { name: "Scrapped", value: 234, color: "hsl(0, 84%, 60%)" },
  { name: "Pending", value: 45, color: "hsl(280, 65%, 60%)" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg">
      <p className="text-xs font-semibold text-foreground mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <div className="h-2 w-2 rounded-full" style={{ background: p.color }} />
          <span className="text-muted-foreground">{p.name}:</span>
          <span className="font-semibold text-foreground">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

export const TyreConsumptionChart = () => (
  <div className="glass-card p-5 animate-fade-up animate-fade-up-delay-1">
    <div className="flex items-center justify-between mb-5">
      <div>
        <h3 className="font-semibold text-card-foreground text-[15px]">Tyre Consumption Trends</h3>
        <p className="text-[11px] text-muted-foreground mt-0.5">Monthly issue, repair, and scrap overview</p>
      </div>
      <div className="flex items-center gap-4">
        {[
          { label: "Issued", color: "hsl(217, 91%, 60%)" },
          { label: "Repaired", color: "hsl(162, 63%, 41%)" },
          { label: "Scrapped", color: "hsl(0, 84%, 60%)" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full" style={{ background: item.color }} />
            <span className="text-[11px] text-muted-foreground font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={consumptionData} barGap={2} barCategoryGap="20%">
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(220, 9%, 46%)" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: "hsl(220, 9%, 46%)" }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "hsl(220, 14%, 96%)", radius: 4 }} />
        <Bar dataKey="issued" fill="hsl(217, 91%, 60%)" radius={[6, 6, 0, 0]} name="Issued" />
        <Bar dataKey="repaired" fill="hsl(162, 63%, 41%)" radius={[6, 6, 0, 0]} name="Repaired" />
        <Bar dataKey="scrapped" fill="hsl(0, 84%, 60%)" radius={[6, 6, 0, 0]} name="Scrapped" />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export const TyreLifecyclePie = () => {
  const total = lifecycleData.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="glass-card p-5 animate-fade-up animate-fade-up-delay-2">
      <div className="mb-5">
        <h3 className="font-semibold text-card-foreground text-[15px]">Tyre Lifecycle Distribution</h3>
        <p className="text-[11px] text-muted-foreground mt-0.5">Current status of all {total.toLocaleString()} tyres</p>
      </div>
      <div className="flex items-center gap-6">
        <div className="w-[200px] h-[200px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={lifecycleData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
                strokeWidth={0}
              >
                {lifecycleData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-3">
          {lifecycleData.map((entry) => {
            const pct = ((entry.value / total) * 100).toFixed(1);
            return (
              <div key={entry.name} className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-sm shrink-0" style={{ backgroundColor: entry.color }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-xs font-medium text-card-foreground">{entry.name}</span>
                    <span className="text-xs font-bold text-card-foreground">{entry.value}</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, backgroundColor: entry.color }}
                    />
                  </div>
                </div>
                <span className="text-[11px] text-muted-foreground font-medium w-10 text-right">{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
