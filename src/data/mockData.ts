import type { Tyre, Vehicle, TyreAssignment, InventoryMovement, StockLocation, StockSummary, WheelPosition } from "@/types/tyre";

// ── Brands ──
export const BRANDS = [
  { id: "BR001", name: "Bridgestone", country: "Japan" },
  { id: "BR002", name: "Michelin", country: "France" },
  { id: "BR003", name: "Continental", country: "Germany" },
  { id: "BR004", name: "Goodyear", country: "USA" },
  { id: "BR005", name: "Pirelli", country: "Italy" },
];

// ── Locations ──
export const LOCATIONS: StockLocation[] = [
  { id: "LOC001", name: "Central Warehouse", type: "warehouse", zone: "Zone A" },
  { id: "LOC002", name: "Satellite Store - Depot A", type: "satellite_store", zone: "Zone B" },
  { id: "LOC003", name: "Satellite Store - Depot B", type: "satellite_store", zone: "Zone C" },
  { id: "LOC004", name: "Main Workshop", type: "workshop", zone: "Zone A" },
  { id: "LOC005", name: "Scrap Yard - Central", type: "scrap_yard", zone: "Zone D" },
];

// ── Tyres ──
export const MOCK_TYRES: Tyre[] = [
  { id: "T001", serialNumber: "TYR-2024-0001", brandId: "BR001", brandName: "Bridgestone", model: "R194", specId: "SP001", size: "315/80R22.5", prRating: 18, batchId: "BAT-2024-01", acquisitionCost: 58500, manufactureDate: "2024-01-15", receivedDate: "2024-02-01", status: "warehouse_stock", currentLocationId: "LOC001", currentLocationName: "Central Warehouse", conditionGrade: "A", totalKm: 0, totalRepairCount: 0, isUnderInvestigation: false },
  { id: "T002", serialNumber: "TYR-2024-0002", brandId: "BR001", brandName: "Bridgestone", model: "R194", specId: "SP001", size: "315/80R22.5", prRating: 18, batchId: "BAT-2024-01", acquisitionCost: 58500, manufactureDate: "2024-01-15", receivedDate: "2024-02-01", status: "installed", currentLocationId: "LOC001", currentLocationName: "Vehicle KA-01-AB-1234", conditionGrade: "B", totalKm: 42350, totalRepairCount: 0, isUnderInvestigation: false },
  { id: "T003", serialNumber: "TYR-2024-0003", brandId: "BR002", brandName: "Michelin", model: "XZA3", specId: "SP002", size: "315/80R22.5", prRating: 20, batchId: "BAT-2024-02", acquisitionCost: 72000, manufactureDate: "2024-02-10", receivedDate: "2024-03-01", status: "installed", currentLocationId: "LOC001", currentLocationName: "Vehicle KA-01-CD-5678", conditionGrade: "A", totalKm: 28400, totalRepairCount: 0, isUnderInvestigation: false },
  { id: "T004", serialNumber: "TYR-2024-0004", brandId: "BR003", brandName: "Continental", model: "HDR2+", specId: "SP003", size: "295/80R22.5", prRating: 16, batchId: "BAT-2024-03", acquisitionCost: 62000, manufactureDate: "2024-03-05", receivedDate: "2024-03-20", status: "removed_pending_inspection", currentLocationId: "LOC004", currentLocationName: "Main Workshop", conditionGrade: "C", totalKm: 65200, totalRepairCount: 1, isUnderInvestigation: false },
  { id: "T005", serialNumber: "TYR-2024-0005", brandId: "BR004", brandName: "Goodyear", model: "KMAX S", specId: "SP004", size: "315/80R22.5", prRating: 18, batchId: "BAT-2024-04", acquisitionCost: 55000, manufactureDate: "2024-01-20", receivedDate: "2024-02-15", status: "repair_pending", currentLocationId: "LOC004", currentLocationName: "Main Workshop", conditionGrade: "D", totalKm: 78900, totalRepairCount: 2, isUnderInvestigation: false },
  { id: "T006", serialNumber: "TYR-2024-0006", brandId: "BR005", brandName: "Pirelli", model: "TH:01", specId: "SP005", size: "295/80R22.5", prRating: 16, batchId: "BAT-2024-05", acquisitionCost: 67500, manufactureDate: "2024-04-01", receivedDate: "2024-04-15", status: "satellite_stock", currentLocationId: "LOC002", currentLocationName: "Satellite Store - Depot A", conditionGrade: "A", totalKm: 0, totalRepairCount: 0, isUnderInvestigation: false },
  { id: "T007", serialNumber: "TYR-2024-0007", brandId: "BR001", brandName: "Bridgestone", model: "R168", specId: "SP006", size: "315/80R22.5", prRating: 18, batchId: "BAT-2024-01", acquisitionCost: 58500, manufactureDate: "2024-01-15", receivedDate: "2024-02-01", status: "scrap_yard", currentLocationId: "LOC005", currentLocationName: "Scrap Yard - Central", conditionGrade: "F", totalKm: 112000, totalRepairCount: 3, isUnderInvestigation: true },
  { id: "T008", serialNumber: "TYR-2024-0008", brandId: "BR002", brandName: "Michelin", model: "XZA3", specId: "SP002", size: "315/80R22.5", prRating: 20, batchId: "BAT-2024-02", acquisitionCost: 72000, manufactureDate: "2024-02-10", receivedDate: "2024-03-01", status: "reusable_stock", currentLocationId: "LOC001", currentLocationName: "Central Warehouse", conditionGrade: "B", totalKm: 45000, totalRepairCount: 1, isUnderInvestigation: false },
  { id: "T009", serialNumber: "TYR-2024-0009", brandId: "BR003", brandName: "Continental", model: "HDR2+", specId: "SP003", size: "295/80R22.5", prRating: 16, batchId: "BAT-2024-03", acquisitionCost: 62000, manufactureDate: "2024-03-05", receivedDate: "2024-03-20", status: "issued", currentLocationId: "LOC002", currentLocationName: "Satellite Store - Depot A", conditionGrade: "A", totalKm: 0, totalRepairCount: 0, isUnderInvestigation: false },
  { id: "T010", serialNumber: "TYR-2024-0010", brandId: "BR004", brandName: "Goodyear", model: "KMAX D", specId: "SP007", size: "315/80R22.5", prRating: 18, batchId: "BAT-2024-04", acquisitionCost: 55000, manufactureDate: "2024-01-20", receivedDate: "2024-02-15", status: "installed", currentLocationId: "LOC001", currentLocationName: "Vehicle KA-02-EF-9012", conditionGrade: "B", totalKm: 34500, totalRepairCount: 0, isUnderInvestigation: false },
  { id: "T011", serialNumber: "TYR-2024-0011", brandId: "BR001", brandName: "Bridgestone", model: "R194", specId: "SP001", size: "315/80R22.5", prRating: 18, batchId: "BAT-2024-06", acquisitionCost: 58500, manufactureDate: "2024-05-01", receivedDate: "2024-05-15", status: "warehouse_stock", currentLocationId: "LOC001", currentLocationName: "Central Warehouse", conditionGrade: "A", totalKm: 0, totalRepairCount: 0, isUnderInvestigation: false },
  { id: "T012", serialNumber: "TYR-2024-0012", brandId: "BR002", brandName: "Michelin", model: "X Multi D", specId: "SP008", size: "295/80R22.5", prRating: 16, batchId: "BAT-2024-07", acquisitionCost: 68000, manufactureDate: "2024-04-20", receivedDate: "2024-05-10", status: "quality_hold", currentLocationId: "LOC001", currentLocationName: "Central Warehouse", conditionGrade: "A", totalKm: 0, totalRepairCount: 0, isUnderInvestigation: false },
  { id: "T013", serialNumber: "TYR-2024-0013", brandId: "BR005", brandName: "Pirelli", model: "TH:01", specId: "SP005", size: "295/80R22.5", prRating: 16, batchId: "BAT-2024-05", acquisitionCost: 67500, manufactureDate: "2024-04-01", receivedDate: "2024-04-15", status: "scrap_pending_approval", currentLocationId: "LOC004", currentLocationName: "Main Workshop", conditionGrade: "E", totalKm: 92000, totalRepairCount: 2, isUnderInvestigation: false },
  { id: "T014", serialNumber: "TYR-2024-0014", brandId: "BR003", brandName: "Continental", model: "HSR2", specId: "SP009", size: "315/80R22.5", prRating: 18, batchId: "BAT-2024-08", acquisitionCost: 64000, manufactureDate: "2024-06-01", receivedDate: "2024-06-15", status: "warehouse_stock", currentLocationId: "LOC001", currentLocationName: "Central Warehouse", conditionGrade: "A", totalKm: 0, totalRepairCount: 0, isUnderInvestigation: false },
  { id: "T015", serialNumber: "TYR-2024-0015", brandId: "BR004", brandName: "Goodyear", model: "KMAX S", specId: "SP004", size: "315/80R22.5", prRating: 18, batchId: "BAT-2024-04", acquisitionCost: 55000, manufactureDate: "2024-01-20", receivedDate: "2024-02-15", status: "installed", currentLocationId: "LOC001", currentLocationName: "Vehicle KA-03-GH-3456", conditionGrade: "B", totalKm: 51200, totalRepairCount: 0, isUnderInvestigation: false },
];

// ── Vehicles ──
export const MOCK_VEHICLES: Vehicle[] = [
  { id: "V001", plateNumber: "KA-01-AB-1234", fleetCode: "FL-001", model: "Tata Prima 4928", vehicleType: "Tipper Truck", status: "active", currentDriver: "Abebe Kebede", lastOdometer: 142350, totalWheelPositions: 10 },
  { id: "V002", plateNumber: "KA-01-CD-5678", fleetCode: "FL-002", model: "Ashok Leyland 4220", vehicleType: "Transit Mixer", status: "active", currentDriver: "Dawit Tadesse", lastOdometer: 98400, totalWheelPositions: 10 },
  { id: "V003", plateNumber: "KA-02-EF-9012", fleetCode: "FL-003", model: "CAT 950GC", vehicleType: "Wheel Loader", status: "maintenance", currentDriver: "Fikru Haile", lastOdometer: 34500, totalWheelPositions: 4 },
  { id: "V004", plateNumber: "KA-03-GH-3456", fleetCode: "FL-004", model: "Sinotruk HOWO", vehicleType: "Water Tanker", status: "active", currentDriver: "Girma Solomon", lastOdometer: 87200, totalWheelPositions: 6 },
  { id: "V005", plateNumber: "KA-04-IJ-7890", fleetCode: "FL-005", model: "Tata LPT 3118", vehicleType: "Flatbed Truck", status: "active", currentDriver: "Henok Mesfin", lastOdometer: 112800, totalWheelPositions: 6 },
  { id: "V006", plateNumber: "KA-05-KL-2345", fleetCode: "FL-006", model: "MAN TGS 33.400", vehicleType: "Tipper Truck", status: "idle", currentDriver: undefined, lastOdometer: 156000, totalWheelPositions: 10 },
];

// ── Wheel Positions ──
export const WHEEL_POSITIONS: WheelPosition[] = [
  { id: "WP01", vehicleTypeId: "tipper", code: "LF", axle: "Front", side: "Left", label: "Left Front (Steer)" },
  { id: "WP02", vehicleTypeId: "tipper", code: "RF", axle: "Front", side: "Right", label: "Right Front (Steer)" },
  { id: "WP03", vehicleTypeId: "tipper", code: "LRI", axle: "Rear 1", side: "Left", label: "Left Rear 1 Inner" },
  { id: "WP04", vehicleTypeId: "tipper", code: "LRO", axle: "Rear 1", side: "Left", label: "Left Rear 1 Outer" },
  { id: "WP05", vehicleTypeId: "tipper", code: "RRI", axle: "Rear 1", side: "Right", label: "Right Rear 1 Inner" },
  { id: "WP06", vehicleTypeId: "tipper", code: "RRO", axle: "Rear 1", side: "Right", label: "Right Rear 1 Outer" },
  { id: "WP07", vehicleTypeId: "tipper", code: "LR2I", axle: "Rear 2", side: "Left", label: "Left Rear 2 Inner" },
  { id: "WP08", vehicleTypeId: "tipper", code: "LR2O", axle: "Rear 2", side: "Left", label: "Left Rear 2 Outer" },
  { id: "WP09", vehicleTypeId: "tipper", code: "RR2I", axle: "Rear 2", side: "Right", label: "Right Rear 2 Inner" },
  { id: "WP10", vehicleTypeId: "tipper", code: "RR2O", axle: "Rear 2", side: "Right", label: "Right Rear 2 Outer" },
];

// ── Active Assignments ──
export const MOCK_ASSIGNMENTS: TyreAssignment[] = [
  { id: "A001", tyreId: "T002", tyreSerial: "TYR-2024-0002", tyreBrand: "Bridgestone", tyreModel: "R194", vehicleId: "V001", vehiclePlate: "KA-01-AB-1234", wheelPositionId: "WP01", wheelPositionLabel: "Left Front (Steer)", installedAt: "2024-03-15T08:30:00", removedAt: null, startKm: 100000, endKm: null, driverId: "D001", driverName: "Abebe Kebede", routeId: "RT001", routeName: "Addis - Adama Highway", installedBy: "Tekle W.", verifiedBy: "Supervisor A", status: "active" },
  { id: "A002", tyreId: "T003", tyreSerial: "TYR-2024-0003", tyreBrand: "Michelin", tyreModel: "XZA3", vehicleId: "V002", vehiclePlate: "KA-01-CD-5678", wheelPositionId: "WP02", wheelPositionLabel: "Right Front (Steer)", installedAt: "2024-04-01T10:15:00", removedAt: null, startKm: 70000, endKm: null, driverId: "D002", driverName: "Dawit Tadesse", routeId: "RT002", routeName: "Hawassa - Shashemene", installedBy: "Mekonnen G.", verifiedBy: "Supervisor B", status: "active" },
  { id: "A003", tyreId: "T010", tyreSerial: "TYR-2024-0010", tyreBrand: "Goodyear", tyreModel: "KMAX D", vehicleId: "V003", vehiclePlate: "KA-02-EF-9012", wheelPositionId: "WP01", wheelPositionLabel: "Left Front", installedAt: "2024-05-10T14:00:00", removedAt: null, startKm: 0, endKm: null, driverId: "D003", driverName: "Fikru Haile", routeId: "RT003", routeName: "Site Operations", installedBy: "Tekle W.", verifiedBy: null, status: "active" },
  { id: "A004", tyreId: "T015", tyreSerial: "TYR-2024-0015", tyreBrand: "Goodyear", tyreModel: "KMAX S", vehicleId: "V004", vehiclePlate: "KA-03-GH-3456", wheelPositionId: "WP03", wheelPositionLabel: "Left Rear 1 Inner", installedAt: "2024-04-20T09:45:00", removedAt: null, startKm: 36000, endKm: null, driverId: "D004", driverName: "Girma Solomon", routeId: "RT004", routeName: "Mekelle - Adigrat", installedBy: "Mekonnen G.", verifiedBy: "Supervisor A", status: "active" },
  { id: "A005", tyreId: "T004", tyreSerial: "TYR-2024-0004", tyreBrand: "Continental", tyreModel: "HDR2+", vehicleId: "V001", vehiclePlate: "KA-01-AB-1234", wheelPositionId: "WP03", wheelPositionLabel: "Left Rear 1 Inner", installedAt: "2024-02-10T11:00:00", removedAt: "2024-06-15T16:30:00", startKm: 77000, endKm: 142200, driverId: "D001", driverName: "Abebe Kebede", routeId: "RT001", routeName: "Addis - Adama Highway", installedBy: "Tekle W.", verifiedBy: "Supervisor A", removalReason: "Tread depth below minimum — uneven wear pattern", status: "completed" },
];

// ── Recent Movements ──
export const MOCK_MOVEMENTS: InventoryMovement[] = [
  { id: "MV001", assetType: "tyre", assetId: "T001", assetSerial: "TYR-2024-0001", movementType: "receipt", fromLocation: "Vendor", toLocation: "Central Warehouse", performedBy: "Storekeeper A", approvedBy: "Supervisor A", referenceType: "PO", referenceId: "PO-2024-0012", timestamp: "2024-02-01T09:00:00", notes: "Batch BAT-2024-01 received, 12 units" },
  { id: "MV002", assetType: "tyre", assetId: "T006", assetSerial: "TYR-2024-0006", movementType: "transfer", fromLocation: "Central Warehouse", toLocation: "Satellite Store - Depot A", performedBy: "Storekeeper A", approvedBy: null, referenceType: "TR", referenceId: "TR-2024-0045", timestamp: "2024-04-16T10:30:00", notes: "Stock replenishment" },
  { id: "MV003", assetType: "tyre", assetId: "T002", assetSerial: "TYR-2024-0002", movementType: "install", fromLocation: "Central Warehouse", toLocation: "Vehicle KA-01-AB-1234", performedBy: "Tekle W.", approvedBy: "Supervisor A", referenceType: "INST", referenceId: "A001", timestamp: "2024-03-15T08:30:00", notes: "Installed at Left Front (Steer)" },
  { id: "MV004", assetType: "tyre", assetId: "T004", assetSerial: "TYR-2024-0004", movementType: "remove", fromLocation: "Vehicle KA-01-AB-1234", toLocation: "Main Workshop", performedBy: "Tekle W.", approvedBy: "Supervisor A", referenceType: "REM", referenceId: "A005", timestamp: "2024-06-15T16:30:00", notes: "Removed — tread depth below minimum" },
  { id: "MV005", assetType: "tyre", assetId: "T007", assetSerial: "TYR-2024-0007", movementType: "scrap", fromLocation: "Main Workshop", toLocation: "Scrap Yard - Central", performedBy: "Inspector B", approvedBy: "Supervisor B", referenceType: "SCRAP", referenceId: "SC-001", timestamp: "2024-06-20T14:00:00", notes: "Casing damage beyond repair — 3rd repair cycle" },
];

// ── Stock Summaries ──
export const MOCK_STOCK_SUMMARIES: StockSummary[] = [
  { locationId: "LOC001", locationName: "Central Warehouse", newStock: 48, issuedNotInstalled: 5, removedPendingInspection: 0, repairPending: 0, reusableApproved: 12, scrapApproved: 0, total: 65 },
  { locationId: "LOC002", locationName: "Satellite Store - Depot A", newStock: 18, issuedNotInstalled: 3, removedPendingInspection: 2, repairPending: 0, reusableApproved: 4, scrapApproved: 0, total: 27 },
  { locationId: "LOC003", locationName: "Satellite Store - Depot B", newStock: 12, issuedNotInstalled: 1, removedPendingInspection: 1, repairPending: 0, reusableApproved: 2, scrapApproved: 0, total: 16 },
  { locationId: "LOC004", locationName: "Main Workshop", newStock: 0, issuedNotInstalled: 0, removedPendingInspection: 8, repairPending: 5, reusableApproved: 0, scrapApproved: 3, total: 16 },
  { locationId: "LOC005", locationName: "Scrap Yard - Central", newStock: 0, issuedNotInstalled: 0, removedPendingInspection: 0, repairPending: 0, reusableApproved: 0, scrapApproved: 42, total: 42 },
];
