import { useState, useMemo } from "react";
import {
  Search,
  Filter,
  Download,
  Plus,
  ArrowRightLeft,
  PackageCheck,
  Warehouse,
  AlertTriangle,
  ChevronRight,
  Eye,
  MapPin,
  CircleDot,
  X,
  Wrench,
  Trash2,
  RotateCcw,
  Package,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { MOCK_TYRES, MOCK_STOCK_SUMMARIES, MOCK_MOVEMENTS, LOCATIONS } from "@/data/mockData";
import type { Tyre, TyreStatus, InventoryMovement } from "@/types/tyre";

// ── Stock Summary Cards ──
const StockOverviewCards = () => {
  const totalByStatus = useMemo(() => {
    const counts: Record<string, number> = {};
    MOCK_TYRES.forEach((t) => {
      counts[t.status] = (counts[t.status] || 0) + 1;
    });
    return counts;
  }, []);

  const summaryCards = [
    { label: "Available Stock", value: (totalByStatus["warehouse_stock"] || 0) + (totalByStatus["satellite_stock"] || 0) + (totalByStatus["reusable_stock"] || 0), icon: <PackageCheck className="h-4 w-4" />, color: "text-success", bg: "bg-success/10" },
    { label: "Currently Installed", value: totalByStatus["installed"] || 0, icon: <CircleDot className="h-4 w-4" />, color: "text-primary", bg: "bg-primary/10" },
    { label: "Pending Actions", value: (totalByStatus["removed_pending_inspection"] || 0) + (totalByStatus["repair_pending"] || 0) + (totalByStatus["scrap_pending_approval"] || 0), icon: <AlertTriangle className="h-4 w-4" />, color: "text-warning", bg: "bg-warning/10" },
    { label: "Scrap / Disposed", value: (totalByStatus["scrap_yard"] || 0) + (totalByStatus["disposed"] || 0), icon: <Trash2 className="h-4 w-4" />, color: "text-destructive", bg: "bg-destructive/10" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {summaryCards.map((card) => (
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
  );
};

// ── Location Stock Table ──
const LocationStockTable = () => (
  <div className="glass-card overflow-hidden">
    <div className="p-4 border-b border-border/50 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Warehouse className="h-4 w-4 text-primary" />
        <h3 className="font-semibold text-[15px]">Stock by Location</h3>
      </div>
      <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
        <Download className="h-3.5 w-3.5 mr-1" /> Export
      </Button>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b bg-muted/30">
            <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Location</th>
            <th className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">New</th>
            <th className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Issued</th>
            <th className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Pending Insp.</th>
            <th className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Repair</th>
            <th className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Reusable</th>
            <th className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Scrap</th>
            <th className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Total</th>
          </tr>
        </thead>
        <tbody>
          {MOCK_STOCK_SUMMARIES.map((loc) => (
            <tr key={loc.locationId} className="border-b border-border/30 hover:bg-muted/20 transition-colors">
              <td className="py-3 px-4">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="font-medium text-card-foreground">{loc.locationName}</span>
                </div>
              </td>
              <td className="py-3 px-3 text-center font-medium">{loc.newStock}</td>
              <td className="py-3 px-3 text-center font-medium">{loc.issuedNotInstalled}</td>
              <td className="py-3 px-3 text-center">
                {loc.removedPendingInspection > 0 ? (
                  <span className="font-semibold text-warning">{loc.removedPendingInspection}</span>
                ) : (
                  <span className="text-muted-foreground">0</span>
                )}
              </td>
              <td className="py-3 px-3 text-center">
                {loc.repairPending > 0 ? (
                  <span className="font-semibold text-warning">{loc.repairPending}</span>
                ) : (
                  <span className="text-muted-foreground">0</span>
                )}
              </td>
              <td className="py-3 px-3 text-center font-medium text-success">{loc.reusableApproved}</td>
              <td className="py-3 px-3 text-center">
                {loc.scrapApproved > 0 ? (
                  <span className="font-semibold text-destructive">{loc.scrapApproved}</span>
                ) : (
                  <span className="text-muted-foreground">0</span>
                )}
              </td>
              <td className="py-3 px-3 text-center font-bold text-card-foreground">{loc.total}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-muted/40">
            <td className="py-3 px-4 font-bold text-card-foreground">Total</td>
            {["newStock", "issuedNotInstalled", "removedPendingInspection", "repairPending", "reusableApproved", "scrapApproved", "total"].map((key) => (
              <td key={key} className="py-3 px-3 text-center font-bold text-card-foreground">
                {MOCK_STOCK_SUMMARIES.reduce((sum, loc) => sum + (loc[key as keyof typeof loc] as number), 0)}
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
);

// ── Tyre Detail Sheet ──
const TyreDetailSheet = ({ tyre, open, onClose }: { tyre: Tyre | null; open: boolean; onClose: () => void }) => {
  if (!tyre) return null;

  const detailRows = [
    { label: "Serial Number", value: tyre.serialNumber },
    { label: "Brand / Model", value: `${tyre.brandName} ${tyre.model}` },
    { label: "Size", value: tyre.size },
    { label: "PR Rating", value: tyre.prRating.toString() },
    { label: "Batch", value: tyre.batchId },
    { label: "Acquisition Cost", value: `ETB ${tyre.acquisitionCost.toLocaleString()}` },
    { label: "Manufacture Date", value: tyre.manufactureDate },
    { label: "Received Date", value: tyre.receivedDate },
    { label: "Location", value: tyre.currentLocationName },
    { label: "Condition Grade", value: tyre.conditionGrade },
    { label: "Total KM", value: tyre.totalKm.toLocaleString() },
    { label: "Repair Count", value: tyre.totalRepairCount.toString() },
  ];

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-[420px] sm:w-[480px] overflow-y-auto">
        <SheetHeader className="pb-4 border-b">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <CircleDot className="h-5 w-5 text-primary" />
            </div>
            <div>
              <SheetTitle className="text-lg">{tyre.serialNumber}</SheetTitle>
              <p className="text-sm text-muted-foreground">{tyre.brandName} {tyre.model}</p>
            </div>
          </div>
        </SheetHeader>

        <div className="mt-5 space-y-5">
          {/* Status */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Status</span>
            <StatusBadge status={tyre.status} />
          </div>

          {tyre.isUnderInvestigation && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              <span className="text-sm font-semibold text-destructive">Under Investigation</span>
            </div>
          )}

          {/* Details grid */}
          <div className="space-y-2.5">
            {detailRows.map((row) => (
              <div key={row.label} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
                <span className="text-sm text-muted-foreground">{row.label}</span>
                <span className="text-sm font-semibold text-card-foreground">{row.value}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="pt-3 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Actions</p>
            {tyre.status === "warehouse_stock" && (
              <>
                <Button className="w-full justify-start" variant="outline" size="sm">
                  <ArrowRightLeft className="h-4 w-4 mr-2" /> Transfer to Satellite Store
                </Button>
                <Button className="w-full justify-start" variant="outline" size="sm">
                  <Package className="h-4 w-4 mr-2" /> Issue to Technician
                </Button>
              </>
            )}
            {tyre.status === "removed_pending_inspection" && (
              <Button className="w-full justify-start" variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" /> Start Inspection
              </Button>
            )}
            {tyre.status === "repair_pending" && (
              <Button className="w-full justify-start" variant="outline" size="sm">
                <Wrench className="h-4 w-4 mr-2" /> Create Repair Order
              </Button>
            )}
            {tyre.status === "reusable_stock" && (
              <Button className="w-full justify-start" variant="outline" size="sm">
                <RotateCcw className="h-4 w-4 mr-2" /> Approve for Reuse
              </Button>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

// ── Movement History ──
const MovementHistory = () => (
  <div className="glass-card overflow-hidden">
    <div className="p-4 border-b border-border/50 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <ArrowRightLeft className="h-4 w-4 text-primary" />
        <h3 className="font-semibold text-[15px]">Recent Movements</h3>
      </div>
    </div>
    <div className="divide-y divide-border/30">
      {MOCK_MOVEMENTS.map((mv) => {
        const typeConfig: Record<string, { icon: React.ReactNode; color: string }> = {
          receipt: { icon: <PackageCheck className="h-3.5 w-3.5" />, color: "text-success bg-success/10" },
          transfer: { icon: <ArrowRightLeft className="h-3.5 w-3.5" />, color: "text-info bg-info/10" },
          install: { icon: <Wrench className="h-3.5 w-3.5" />, color: "text-primary bg-primary/10" },
          remove: { icon: <RotateCcw className="h-3.5 w-3.5" />, color: "text-warning bg-warning/10" },
          scrap: { icon: <Trash2 className="h-3.5 w-3.5" />, color: "text-destructive bg-destructive/10" },
        };
        const cfg = typeConfig[mv.movementType] || typeConfig.receipt;

        return (
          <div key={mv.id} className="flex items-center gap-3 p-3 hover:bg-muted/20 transition-colors">
            <div className={cn("h-8 w-8 rounded-lg flex items-center justify-center shrink-0", cfg.color)}>
              {cfg.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-card-foreground">{mv.assetSerial}</span>
                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{mv.movementType}</span>
              </div>
              <p className="text-[11px] text-muted-foreground truncate">
                {mv.fromLocation} → {mv.toLocation} · by {mv.performedBy}
              </p>
            </div>
            <span className="text-[10px] text-muted-foreground/60 shrink-0">
              {new Date(mv.timestamp).toLocaleDateString()}
            </span>
          </div>
        );
      })}
    </div>
  </div>
);

// ── Main Inventory Page ──
const InventoryPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [locationFilter, setLocationFilter] = useState<string>("all");
  const [selectedTyre, setSelectedTyre] = useState<Tyre | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const filteredTyres = useMemo(() => {
    return MOCK_TYRES.filter((t) => {
      const matchSearch =
        !searchQuery ||
        t.serialNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.model.toLowerCase().includes(searchQuery.toLowerCase());
      const matchStatus = statusFilter === "all" || t.status === statusFilter;
      const matchLocation = locationFilter === "all" || t.currentLocationId === locationFilter;
      return matchSearch && matchStatus && matchLocation;
    });
  }, [searchQuery, statusFilter, locationFilter]);

  const openDetail = (tyre: Tyre) => {
    setSelectedTyre(tyre);
    setDetailOpen(true);
  };

  return (
    <div className="space-y-6 max-w-[1600px]">
      {/* Header */}
      <div className="flex items-end justify-between animate-fade-up">
        <div>
          <h1 className="text-[26px] font-extrabold text-foreground tracking-tight">Inventory Management</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Serial-based tyre tracking across all locations</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <ArrowRightLeft className="h-4 w-4 mr-1.5" /> Transfer
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-1.5" /> Receive Stock
          </Button>
        </div>
      </div>

      {/* Summary cards */}
      <StockOverviewCards />

      <Tabs defaultValue="assets" className="space-y-4">
        <TabsList className="bg-muted/60">
          <TabsTrigger value="assets" className="text-xs">Asset Registry</TabsTrigger>
          <TabsTrigger value="locations" className="text-xs">By Location</TabsTrigger>
          <TabsTrigger value="movements" className="text-xs">Movements</TabsTrigger>
        </TabsList>

        {/* Asset Registry Tab */}
        <TabsContent value="assets" className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by serial, brand, model..."
                className="pl-9 bg-card border-border/60 h-9 text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              )}
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-44 h-9 text-sm bg-card border-border/60">
                <Filter className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="warehouse_stock">Warehouse Stock</SelectItem>
                <SelectItem value="satellite_stock">Satellite Stock</SelectItem>
                <SelectItem value="installed">Installed</SelectItem>
                <SelectItem value="issued">Issued</SelectItem>
                <SelectItem value="removed_pending_inspection">Pending Inspection</SelectItem>
                <SelectItem value="repair_pending">Repair Pending</SelectItem>
                <SelectItem value="reusable_stock">Reusable</SelectItem>
                <SelectItem value="scrap_yard">Scrap Yard</SelectItem>
                <SelectItem value="quality_hold">Quality Hold</SelectItem>
              </SelectContent>
            </Select>
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-52 h-9 text-sm bg-card border-border/60">
                <MapPin className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
                <SelectValue placeholder="All Locations" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {LOCATIONS.map((loc) => (
                  <SelectItem key={loc.id} value={loc.id}>{loc.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="text-xs text-muted-foreground font-medium ml-1">
              {filteredTyres.length} of {MOCK_TYRES.length} tyres
            </span>
          </div>

          {/* Tyre Table */}
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Serial</th>
                    <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Brand / Model</th>
                    <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Size</th>
                    <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Status</th>
                    <th className="text-left py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Location</th>
                    <th className="text-right py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">KM</th>
                    <th className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Grade</th>
                    <th className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Repairs</th>
                    <th className="text-center py-3 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTyres.map((tyre) => (
                    <tr
                      key={tyre.id}
                      onClick={() => openDetail(tyre)}
                      className={cn(
                        "border-b border-border/20 hover:bg-muted/30 transition-colors cursor-pointer",
                        tyre.isUnderInvestigation && "bg-destructive/[0.03]"
                      )}
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {tyre.isUnderInvestigation && (
                            <AlertTriangle className="h-3.5 w-3.5 text-destructive shrink-0" />
                          )}
                          <span className="font-mono font-semibold text-card-foreground text-[13px]">{tyre.serialNumber}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <div>
                          <span className="font-medium text-card-foreground">{tyre.brandName}</span>
                          <span className="text-muted-foreground ml-1">{tyre.model}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-muted-foreground">{tyre.size}</td>
                      <td className="py-3 px-3">
                        <StatusBadge status={tyre.status} />
                      </td>
                      <td className="py-3 px-3 text-muted-foreground text-[13px]">{tyre.currentLocationName}</td>
                      <td className="py-3 px-3 text-right font-medium text-card-foreground">{tyre.totalKm.toLocaleString()}</td>
                      <td className="py-3 px-3 text-center">
                        <span className={cn(
                          "text-xs font-bold",
                          tyre.conditionGrade === "A" && "text-success",
                          tyre.conditionGrade === "B" && "text-primary",
                          tyre.conditionGrade === "C" && "text-warning",
                          (tyre.conditionGrade === "D" || tyre.conditionGrade === "E" || tyre.conditionGrade === "F") && "text-destructive",
                        )}>
                          {tyre.conditionGrade}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center text-muted-foreground">{tyre.totalRepairCount}</td>
                      <td className="py-3 px-3 text-center">
                        <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* Location Tab */}
        <TabsContent value="locations">
          <LocationStockTable />
        </TabsContent>

        {/* Movements Tab */}
        <TabsContent value="movements">
          <MovementHistory />
        </TabsContent>
      </Tabs>

      {/* Detail Sheet */}
      <TyreDetailSheet tyre={selectedTyre} open={detailOpen} onClose={() => setDetailOpen(false)} />
    </div>
  );
};

export default InventoryPage;
