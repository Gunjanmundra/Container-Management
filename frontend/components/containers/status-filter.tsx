"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type {
  ContainerArrivalStatus,
} from "@/types/container";

export type ContainerStatusFilter =
  | "ALL"
  | ContainerArrivalStatus;

interface StatusFilterProps {
  value: ContainerStatusFilter;
  onChange: (
    value: ContainerStatusFilter
  ) => void;
}

export function StatusFilter({
  value,
  onChange,
}: StatusFilterProps) {
  return (
    <Select
      value={value}
      onValueChange={(value) =>
        onChange(
          value as ContainerStatusFilter
        )
      }
    >
      <SelectTrigger className="w-40">
        <SelectValue />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="ALL">
          All
        </SelectItem>

        <SelectItem value="PENDING">
          Pending
        </SelectItem>

        <SelectItem value="IN_TRANSIT">
          In Transit
        </SelectItem>

        <SelectItem value="DELIVERED">
          Delivered
        </SelectItem>

        <SelectItem value="DELAYED">
          Delayed
        </SelectItem>
      </SelectContent>
    </Select>
  );
}