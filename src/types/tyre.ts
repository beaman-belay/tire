// =========================================
// Core domain types for the Tyre Lifecycle Platform
// =========================================

export type TyreStatus =
  | "received"
  | "quality_hold"
  | "warehouse_stock"
  | "satellite_stock"
  | "issued"
  | "installed"
  | "removed_pending_inspection"
  | "repair_pending"
  | "repaired_pending_approval"
  | "reusable_stock"
  | "scrap_pending_approval"
  | "scrap_yard"
  | "disposed"
  | "missing_under_investigation"
  | "blocked_under_investigation";

export type VehicleStatus = "active" | "maintenance" | "idle" | "decommissioned";

export type MovementType = "receipt" | "transfer" | "issue" | "return" | "install" | "remove" | "scrap" | "adjustment";

export type InspectionResult = "repairable" | "scrap" | "reusable" | "pending";

export type CauseCategory =
  | "puncture"
  | "overload"
  | "over_inflation"
  | "under_inflation"
  | "alignment_issue"
  | "aggressive_braking"
  | "rough_terrain"
  | "casing_defect"
  | "serial_mismatch"
  | "suspected_fraud"
  | "unknown";

export interface TyreBrand {
  id: string;
  name: string;
  country: string;
}

export interface TyreSpec {
  id: string;
  brandId: string;
  brandName: string;
  model: string;
  size: string;
  prRating: number;
  loadRating: string;
  category: string;
}

export interface Tyre {
  id: string;
  serialNumber: string;
  brandId: string;
  brandName: string;
  model: string;
  specId: string;
  size: string;
  prRating: number;
  batchId: string;
  acquisitionCost: number;
  manufactureDate: string;
  receivedDate: string;
  status: TyreStatus;
  currentLocationId: string;
  currentLocationName: string;
  conditionGrade: string;
  totalKm: number;
  totalRepairCount: number;
  isUnderInvestigation: boolean;
}

export interface Vehicle {
  id: string;
  plateNumber: string;
  fleetCode: string;
  model: string;
  vehicleType: string;
  status: VehicleStatus;
  currentDriver?: string;
  lastOdometer: number;
  totalWheelPositions: number;
}

export interface WheelPosition {
  id: string;
  vehicleTypeId: string;
  code: string;
  axle: string;
  side: string;
  label: string;
}

export interface TyreAssignment {
  id: string;
  tyreId: string;
  tyreSerial: string;
  tyreBrand: string;
  tyreModel: string;
  vehicleId: string;
  vehiclePlate: string;
  wheelPositionId: string;
  wheelPositionLabel: string;
  installedAt: string;
  removedAt: string | null;
  startKm: number;
  endKm: number | null;
  driverId: string;
  driverName: string;
  routeId: string;
  routeName: string;
  installedBy: string;
  verifiedBy: string | null;
  removalReason?: string;
  status: "active" | "completed";
}

export interface InventoryMovement {
  id: string;
  assetType: "tyre" | "inner_tube";
  assetId: string;
  assetSerial: string;
  movementType: MovementType;
  fromLocation: string;
  toLocation: string;
  performedBy: string;
  approvedBy: string | null;
  referenceType: string;
  referenceId: string;
  timestamp: string;
  notes: string;
}

export interface StockLocation {
  id: string;
  name: string;
  type: "warehouse" | "satellite_store" | "workshop" | "scrap_yard";
  zone: string;
}

export interface StockSummary {
  locationId: string;
  locationName: string;
  newStock: number;
  issuedNotInstalled: number;
  removedPendingInspection: number;
  repairPending: number;
  reusableApproved: number;
  scrapApproved: number;
  total: number;
}

// Status display config
export const TYRE_STATUS_CONFIG: Record<TyreStatus, { label: string; color: string; bgColor: string; borderColor: string }> = {
  received: { label: "Received", color: "text-info", bgColor: "bg-info/10", borderColor: "border-info/20" },
  quality_hold: { label: "Quality Hold", color: "text-warning", bgColor: "bg-warning/10", borderColor: "border-warning/20" },
  warehouse_stock: { label: "Warehouse", color: "text-success", bgColor: "bg-success/10", borderColor: "border-success/20" },
  satellite_stock: { label: "Satellite Store", color: "text-success", bgColor: "bg-success/10", borderColor: "border-success/20" },
  issued: { label: "Issued", color: "text-primary", bgColor: "bg-primary/10", borderColor: "border-primary/20" },
  installed: { label: "Installed", color: "text-primary", bgColor: "bg-primary/10", borderColor: "border-primary/20" },
  removed_pending_inspection: { label: "Pending Inspection", color: "text-warning", bgColor: "bg-warning/10", borderColor: "border-warning/20" },
  repair_pending: { label: "Repair Pending", color: "text-warning", bgColor: "bg-warning/10", borderColor: "border-warning/20" },
  repaired_pending_approval: { label: "Repair Approval", color: "text-info", bgColor: "bg-info/10", borderColor: "border-info/20" },
  reusable_stock: { label: "Reusable", color: "text-success", bgColor: "bg-success/10", borderColor: "border-success/20" },
  scrap_pending_approval: { label: "Scrap Pending", color: "text-destructive", bgColor: "bg-destructive/10", borderColor: "border-destructive/20" },
  scrap_yard: { label: "Scrap Yard", color: "text-destructive", bgColor: "bg-destructive/10", borderColor: "border-destructive/20" },
  disposed: { label: "Disposed", color: "text-muted-foreground", bgColor: "bg-muted", borderColor: "border-border" },
  missing_under_investigation: { label: "Missing", color: "text-destructive", bgColor: "bg-destructive/10", borderColor: "border-destructive/20" },
  blocked_under_investigation: { label: "Blocked", color: "text-destructive", bgColor: "bg-destructive/10", borderColor: "border-destructive/20" },
};

export const VEHICLE_STATUS_CONFIG: Record<VehicleStatus, { label: string; color: string; bgColor: string; borderColor: string }> = {
  active: { label: "Active", color: "text-success", bgColor: "bg-success/10", borderColor: "border-success/20" },
  maintenance: { label: "Maintenance", color: "text-warning", bgColor: "bg-warning/10", borderColor: "border-warning/20" },
  idle: { label: "Idle", color: "text-muted-foreground", bgColor: "bg-muted", borderColor: "border-border" },
  decommissioned: { label: "Decommissioned", color: "text-destructive", bgColor: "bg-destructive/10", borderColor: "border-destructive/20" },
};
