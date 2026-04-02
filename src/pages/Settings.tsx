import { Settings, Database, Bell, Globe, Shield, Palette } from "lucide-react";
import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const settingSections = [
  { title: "General", icon: <Globe className="h-4 w-4" />, settings: [
    { label: "Organization Name", value: "Ethiopian Construction Corp.", type: "text" },
    { label: "Default Currency", value: "ETB (Ethiopian Birr)", type: "text" },
    { label: "Timezone", value: "Africa/Addis_Ababa (UTC+3)", type: "text" },
  ]},
  { title: "Notifications", icon: <Bell className="h-4 w-4" />, settings: [
    { label: "Email alerts for anomalies", type: "toggle", enabled: true },
    { label: "SMS alerts for critical events", type: "toggle", enabled: false },
    { label: "Daily summary email", type: "toggle", enabled: true },
  ]},
  { title: "Security", icon: <Shield className="h-4 w-4" />, settings: [
    { label: "Require MFA for admin roles", type: "toggle", enabled: true },
    { label: "Session timeout (minutes)", value: "30", type: "text" },
    { label: "Enforce password complexity", type: "toggle", enabled: true },
  ]},
  { title: "Data", icon: <Database className="h-4 w-4" />, settings: [
    { label: "Auto-backup frequency", value: "Daily at 02:00 AM", type: "text" },
    { label: "Audit log retention", value: "5 years", type: "text" },
    { label: "Enable data export", type: "toggle", enabled: true },
  ]},
];

const SettingsPage = () => (
  <div className="space-y-6 max-w-[1000px]">
    <div className="animate-fade-up">
      <h1 className="text-[26px] font-extrabold text-foreground tracking-tight">Settings</h1>
      <p className="text-sm text-muted-foreground mt-0.5">System configuration and preferences</p>
    </div>
    <div className="space-y-4">
      {settingSections.map((section) => (
        <div key={section.title} className="glass-card overflow-hidden">
          <div className="p-4 border-b border-border/50 flex items-center gap-2">
            <span className="text-primary">{section.icon}</span>
            <h3 className="font-semibold text-[15px]">{section.title}</h3>
          </div>
          <div className="divide-y divide-border/30">
            {section.settings.map((s) => (
              <div key={s.label} className="flex items-center justify-between p-4">
                <Label className="text-sm font-medium text-card-foreground">{s.label}</Label>
                {s.type === "toggle" ? (
                  <Switch defaultChecked={(s as any).enabled} />
                ) : (
                  <span className="text-sm text-muted-foreground">{(s as any).value}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default SettingsPage;
