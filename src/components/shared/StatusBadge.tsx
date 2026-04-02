import { cn } from "@/lib/utils";
import { TYRE_STATUS_CONFIG, VEHICLE_STATUS_CONFIG, type TyreStatus, type VehicleStatus } from "@/types/tyre";

interface StatusBadgeProps {
  status: TyreStatus | VehicleStatus;
  type?: "tyre" | "vehicle";
  className?: string;
}

export const StatusBadge = ({ status, type = "tyre", className }: StatusBadgeProps) => {
  const config = type === "tyre"
    ? TYRE_STATUS_CONFIG[status as TyreStatus]
    : VEHICLE_STATUS_CONFIG[status as VehicleStatus];

  if (!config) return <span className="text-xs text-muted-foreground">{status}</span>;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border",
        config.color,
        config.bgColor,
        config.borderColor,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", config.color.replace("text-", "bg-"))} />
      {config.label}
    </span>
  );
};
