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
        status === "ACTIVE"
          ? "default"
          : "secondary"
      }
    >
      {status === "ACTIVE" ? "Active" : "Closed"}
    </Badge>
  );
}