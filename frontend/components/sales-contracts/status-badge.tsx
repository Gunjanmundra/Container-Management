import { Badge } from "@/components/ui/badge";
import { SalesContractStatus } from "@/types/sales-contract";

interface StatusBadgeProps {
  status: SalesContractStatus;
}

export function StatusBadge({
  status,
}: StatusBadgeProps) {
  return (
    <Badge
      variant={
        status === "OPEN"
          ? "default"
          : "secondary"
      }
    >
      {status === "OPEN" ? "Open" : "Closed"}
    </Badge>
  );
}