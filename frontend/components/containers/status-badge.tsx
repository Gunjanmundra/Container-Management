import { Badge } from "@/components/ui/badge";

import type {
  ContainerArrivalStatus,
} from "@/types/container";

interface StatusBadgeProps {
  status: ContainerArrivalStatus;
}

export function StatusBadge({
  status,
}: StatusBadgeProps) {
  const labels: Record<
    ContainerArrivalStatus,
    string
  > = {
    PENDING: "Pending",
    IN_TRANSIT: "In Transit",
    DELIVERED: "Delivered",
    DELAYED: "Delayed",
  };

  return (
    <Badge variant="secondary">
      {labels[status]}
    </Badge>
  );
}