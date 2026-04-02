import { useState, useMemo } from "react";
import {
  Wrench,
  Plus,
  Search,
  Truck,
  CircleDot,
  ChevronRight,
  User,
  MapPin,
  Calendar,
  Gauge,
  ArrowRight,
  AlertTriangle,
  Check,
  X,
  Camera,
  ClipboardList,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { MOCK_ASSIGNMENTS, MOCK_VEHICLES, MOCK_TYRES, WHEEL_POSITIONS } from "@/data/mockData";
import type { TyreAssignment } from "@/types/tyre";

// ── Vehicle Tyre Map ──
const VehicleTyreMap = () => {
  const activeAssignments = MOCK_ASSIGNMENTS.filter((a) => a.status === "active");
  const vehiclesWithAssignments = MOCK_VEHICLES.filter((v) => v.status !== "decommissioned").slice(0, 4);

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Truck className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-[15px]">Vehicle Tyre Assignments</h3>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {vehiclesWithAssignments.map((vehicle) => {
          const assignments = activeAssignments.filter((a) => a.vehicleId === vehicle.id);
          const filled = assignments.length;
          return (
            <div key={vehicle.id} className="p-4 rounded-lg bg-muted/30 border border-border/40 hover:border-primary/30 transition-all cursor-pointer group">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Truck className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-card-foreground text-sm">{vehicle.plateNumber}</p>
                    <p className="text-[11px] text-muted-foreground">{vehicle.vehicleType}</p>
                  </div>
                </div>
                <StatusBadge status={vehicle.status} type="vehicle" />
              </div>

              {/* Wheel positions */}
              <div className="grid grid-cols-5 gap-1.5">
                {Array.from({ length: vehicle.totalWheelPositions }, (_, i) => {
                  const assignment = assignments[i];
                  return (
                    <div
                      key={i}
                      className={cn(
                        "h-8 rounded-md flex items-center justify-center text-[9px] font-bold transition-colors",
                        assignment
                          ? "bg-primary/15 text-primary border border-primary/20"
                          : "bg-muted/60 text-muted-foreground/40 border border-border/30"
                      )}
                      title={assignment ? `${assignment.tyreSerial} — ${assignment.wheelPositionLabel}` : `Position ${i + 1} — Empty`}
                    >
                      {assignment ? "●" : "○"}
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-between mt-2.5">
                <span className="text-[11px] text-muted-foreground">
                  {filled}/{vehicle.totalWheelPositions} positions filled
                </span>
                <span className="text-[11px] text-muted-foreground">
                  ODO: {vehicle.lastOdometer.toLocaleString()} km
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ── Install Tyre Dialog ──
const InstallTyreDialog = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const availableTyres = MOCK_TYRES.filter((t) =>
    ["warehouse_stock", "satellite_stock", "issued", "reusable_stock"].includes(t.status)
  );
  const activeVehicles = MOCK_VEHICLES.filter((v) => v.status === "active" || v.status === "maintenance");

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Wrench className="h-4 w-4 text-primary" />
            </div>
            Install Tyre
          </DialogTitle>
          <DialogDescription>
            Mount a tyre onto a vehicle wheel position. All fields are required.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Vehicle</Label>
              <Select>
                <SelectTrigger className="h-9 text-sm">
                  <SelectValue placeholder="Select vehicle" />
                </SelectTrigger>
                <SelectContent>
                  {activeVehicles.map((v) => (
                    <SelectItem key={v.id} value={v.id}>
                      {v.plateNumber} — {v.vehicleType}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Wheel Position</Label>
              <Select>
                <SelectTrigger className="h-9 text-sm">
                  <SelectValue placeholder="Select position" />
                </SelectTrigger>
                <SelectContent>
                  {WHEEL_POSITIONS.map((wp) => (
                    <SelectItem key={wp.id} value={wp.id}>{wp.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Tyre Serial Number</Label>
            <Select>
              <SelectTrigger className="h-9 text-sm">
                <SelectValue placeholder="Scan or select tyre serial" />
              </SelectTrigger>
              <SelectContent>
                {availableTyres.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.serialNumber} — {t.brandName} {t.model} ({t.size})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Driver</Label>
              <Input placeholder="Driver name" className="h-9 text-sm" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Odometer (km)</Label>
              <Input placeholder="Current reading" type="number" className="h-9 text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Technician</Label>
              <Input placeholder="Installer name" className="h-9 text-sm" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Route</Label>
              <Input placeholder="Assigned route" className="h-9 text-sm" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Condition Photo</Label>
            <div className="border-2 border-dashed border-border/60 rounded-lg p-4 text-center hover:border-primary/40 transition-colors cursor-pointer">
              <Camera className="h-5 w-5 text-muted-foreground mx-auto mb-1" />
              <p className="text-xs text-muted-foreground">Click to capture or upload photo</p>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-lg bg-info/10 border border-info/20">
            <AlertTriangle className="h-4 w-4 text-info shrink-0" />
            <p className="text-xs text-info">Supervisor verification may be required based on approval policy.</p>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={onClose}>
            <Check className="h-4 w-4 mr-1.5" /> Confirm Installation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// ── Remove Tyre Dialog ──
const RemoveTyreDialog = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const activeAssignments = MOCK_ASSIGNMENTS.filter((a) => a.status === "active");

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-warning/10 flex items-center justify-center">
              <CircleDot className="h-4 w-4 text-warning" />
            </div>
            Remove Tyre
          </DialogTitle>
          <DialogDescription>
            Dismount a tyre from its current vehicle assignment.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Current Assignment</Label>
            <Select>
              <SelectTrigger className="h-9 text-sm">
                <SelectValue placeholder="Select installed tyre" />
              </SelectTrigger>
              <SelectContent>
                {activeAssignments.map((a) => (
                  <SelectItem key={a.id} value={a.id}>
                    {a.tyreSerial} on {a.vehiclePlate} — {a.wheelPositionLabel}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Removal Reason</Label>
            <Select>
              <SelectTrigger className="h-9 text-sm">
                <SelectValue placeholder="Select reason" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tread_depth">Tread Depth Below Minimum</SelectItem>
                <SelectItem value="puncture">Puncture / Flat</SelectItem>
                <SelectItem value="burst">Burst / Blowout</SelectItem>
                <SelectItem value="uneven_wear">Uneven Wear</SelectItem>
                <SelectItem value="sidewall_damage">Sidewall Damage</SelectItem>
                <SelectItem value="overheating">Overheating / Heat Damage</SelectItem>
                <SelectItem value="rotation">Planned Rotation</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Odometer at Removal (km)</Label>
              <Input placeholder="Current reading" type="number" className="h-9 text-sm" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Technician</Label>
              <Input placeholder="Who removed it" className="h-9 text-sm" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Damage Photo</Label>
            <div className="border-2 border-dashed border-border/60 rounded-lg p-4 text-center hover:border-primary/40 transition-colors cursor-pointer">
              <Camera className="h-5 w-5 text-muted-foreground mx-auto mb-1" />
              <p className="text-xs text-muted-foreground">Capture damage evidence (required)</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Notes</Label>
            <Textarea placeholder="Additional observations..." className="text-sm resize-none h-16" />
          </div>

          <div className="flex items-center gap-2 p-3 rounded-lg bg-warning/10 border border-warning/20">
            <AlertTriangle className="h-4 w-4 text-warning shrink-0" />
            <p className="text-xs text-warning">Removed tyre will be sent to inspection queue automatically.</p>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant="destructive" onClick={onClose}>
            <X className="h-4 w-4 mr-1.5" /> Confirm Removal
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// ── Recent Operations ──
const RecentOperations = () => {
  const completed = MOCK_ASSIGNMENTS.filter((a) => a.status === "completed");
  const allOps = [
    ...MOCK_ASSIGNMENTS.filter((a) => a.status === "active").map((a) => ({ ...a, opType: "install" as const, opDate: a.installedAt })),
    ...completed.map((a) => ({ ...a, opType: "remove" as const, opDate: a.removedAt! })),
  ].sort((a, b) => new Date(b.opDate).getTime() - new Date(a.opDate).getTime());

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-[15px]">Operation History</h3>
        </div>
      </div>
      <div className="divide-y divide-border/30">
        {allOps.map((op) => (
          <div key={`${op.id}-${op.opType}`} className="flex items-center gap-3 p-3.5 hover:bg-muted/20 transition-colors cursor-pointer">
            <div className={cn(
              "h-9 w-9 rounded-lg flex items-center justify-center shrink-0",
              op.opType === "install" ? "bg-success/10" : "bg-warning/10"
            )}>
              {op.opType === "install" ? (
                <Wrench className="h-4 w-4 text-success" />
              ) : (
                <CircleDot className="h-4 w-4 text-warning" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-card-foreground">{op.tyreSerial}</span>
                <span className={cn(
                  "text-[10px] font-bold uppercase px-1.5 py-0.5 rounded border",
                  op.opType === "install"
                    ? "bg-success/10 text-success border-success/20"
                    : "bg-warning/10 text-warning border-warning/20"
                )}>
                  {op.opType === "install" ? "Installed" : "Removed"}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {op.vehiclePlate} · {op.wheelPositionLabel} · by {op.installedBy}
              </p>
              {op.opType === "remove" && op.removalReason && (
                <p className="text-[11px] text-warning mt-0.5 line-clamp-1">
                  Reason: {op.removalReason}
                </p>
              )}
            </div>
            <div className="text-right shrink-0">
              <p className="text-[11px] text-muted-foreground">
                {new Date(op.opDate).toLocaleDateString()}
              </p>
              <p className="text-[10px] text-muted-foreground/60">
                {new Date(op.opDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── Main Installation Page ──
const InstallationPage = () => {
  const [installOpen, setInstallOpen] = useState(false);
  const [removeOpen, setRemoveOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const activeAssignments = MOCK_ASSIGNMENTS.filter((a) => a.status === "active");

  const filteredAssignments = useMemo(() => {
    if (!searchQuery) return activeAssignments;
    const q = searchQuery.toLowerCase();
    return activeAssignments.filter(
      (a) =>
        a.tyreSerial.toLowerCase().includes(q) ||
        a.vehiclePlate.toLowerCase().includes(q) ||
        a.driverName.toLowerCase().includes(q)
    );
  }, [searchQuery, activeAssignments]);

  return (
    <div className="space-y-6 max-w-[1600px]">
      {/* Header */}
      <div className="flex items-end justify-between animate-fade-up">
        <div>
          <h1 className="text-[26px] font-extrabold text-foreground tracking-tight">Installation & Removal</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage tyre mounting and dismounting operations</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setRemoveOpen(true)}>
            <CircleDot className="h-4 w-4 mr-1.5" /> Remove Tyre
          </Button>
          <Button size="sm" onClick={() => setInstallOpen(true)}>
            <Plus className="h-4 w-4 mr-1.5" /> Install Tyre
          </Button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 animate-fade-up animate-fade-up-delay-1">
        {[
          { label: "Active Installations", value: activeAssignments.length, icon: <Wrench className="h-4 w-4" />, color: "text-primary", bg: "bg-primary/10" },
          { label: "Vehicles with Tyres", value: new Set(activeAssignments.map((a) => a.vehicleId)).size, icon: <Truck className="h-4 w-4" />, color: "text-info", bg: "bg-info/10" },
          { label: "Removals Today", value: 2, icon: <CircleDot className="h-4 w-4" />, color: "text-warning", bg: "bg-warning/10" },
          { label: "Pending Verification", value: activeAssignments.filter((a) => !a.verifiedBy).length, icon: <AlertTriangle className="h-4 w-4" />, color: "text-destructive", bg: "bg-destructive/10" },
        ].map((card) => (
          <div key={card.label} className="glass-card p-4 flex items-center gap-3">
            <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center shrink-0", card.bg)}>
              <span className={card.color}>{card.icon}</span>
            </div>
            <div>
              <p className="text-[22px] font-extrabold text-card-foreground leading-none">{card.value}</p>
              <p className="text-[11px] text-muted-foreground font-medium mt-0.5">{card.label}</p>
            </div>
          </div>
        ))}
      </div>

      <Tabs defaultValue="assignments" className="space-y-4">
        <TabsList className="bg-muted/60">
          <TabsTrigger value="assignments" className="text-xs">Active Assignments</TabsTrigger>
          <TabsTrigger value="vehicles" className="text-xs">Vehicle Map</TabsTrigger>
          <TabsTrigger value="history" className="text-xs">Operation History</TabsTrigger>
        </TabsList>

        {/* Active Assignments */}
        <TabsContent value="assignments" className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by serial, vehicle, driver..."
                className="pl-9 bg-card border-border/60 h-9 text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <span className="text-xs text-muted-foreground font-medium">
              {filteredAssignments.length} active assignments
            </span>
          </div>

          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Tyre Serial</th>
                    <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Vehicle</th>
                    <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Position</th>
                    <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Driver</th>
                    <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Route</th>
                    <th className="text-right py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Start KM</th>
                    <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Installed</th>
                    <th className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Verified</th>
                    <th className="w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAssignments.map((a) => (
                    <tr key={a.id} className="border-b border-border/20 hover:bg-muted/30 transition-colors cursor-pointer">
                      <td className="py-3 px-4">
                        <div>
                          <span className="font-mono font-semibold text-card-foreground text-[13px]">{a.tyreSerial}</span>
                          <p className="text-[11px] text-muted-foreground">{a.tyreBrand} {a.tyreModel}</p>
                        </div>
                      </td>
                      <td className="py-3 px-3 font-medium text-card-foreground">{a.vehiclePlate}</td>
                      <td className="py-3 px-3 text-muted-foreground text-[13px]">{a.wheelPositionLabel}</td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-1.5">
                          <User className="h-3 w-3 text-muted-foreground" />
                          <span className="text-[13px] text-card-foreground">{a.driverName}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span className="text-[13px] text-muted-foreground">{a.routeName}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right font-medium">{a.startKm.toLocaleString()}</td>
                      <td className="py-3 px-3 text-[12px] text-muted-foreground">
                        {new Date(a.installedAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-3 text-center">
                        {a.verifiedBy ? (
                          <span className="h-5 w-5 rounded-full bg-success/10 inline-flex items-center justify-center" title={`Verified by ${a.verifiedBy}`}>
                            <Check className="h-3 w-3 text-success" />
                          </span>
                        ) : (
                          <span className="h-5 w-5 rounded-full bg-warning/10 inline-flex items-center justify-center" title="Pending verification">
                            <AlertTriangle className="h-3 w-3 text-warning" />
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="vehicles">
          <VehicleTyreMap />
        </TabsContent>

        <TabsContent value="history">
          <RecentOperations />
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <InstallTyreDialog open={installOpen} onClose={() => setInstallOpen(false)} />
      <RemoveTyreDialog open={removeOpen} onClose={() => setRemoveOpen(false)} />
    </div>
  );
};

export default InstallationPage;
