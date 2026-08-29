import { Badge } from "@/components/ui/badge";
import type { ContainerArrivalStatus } from "@/types/container";

interface StatusBadgeProps {
  status: ContainerArrivalStatus;
}

export function StatusBadge({
  status,
}: StatusBadgeProps) {
  const config = {
    PENDING: {
      label: "Pending",
      variant: "secondary" as const,
    },

    IN_TRANSIT: {
      label: "In Transit",
      variant: "default" as const,
    },

    DELIVERED: {
      label: "Delivered",
      variant: "outline" as const,
    },

    DELAYED: {
      label: "Delayed",
      variant: "destructive" as const,
    },
  };

  const current = config[status];

  return (
    <Badge variant={current.variant}>
      {current.label}
    </Badge>
  );
}