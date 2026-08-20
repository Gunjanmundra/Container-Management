"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { SalesContractStatus } from "@/types/sales-contract";

export type SalesContractStatusFilter =
  | "ALL"
  | SalesContractStatus;

interface StatusFilterProps {
  value: SalesContractStatusFilter;
  onChange: (value: SalesContractStatusFilter) => void;
}

export function StatusFilter({
  value,
  onChange,
}: StatusFilterProps) {
  return (
    <Select
      value={value}
      onValueChange={(value) =>
        onChange(value as SalesContractStatusFilter)
      }
    >
      <SelectTrigger className="w-40">
        <SelectValue />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="ALL">All</SelectItem>
        <SelectItem value="ACTIVE">Active</SelectItem>
        <SelectItem value="CLOSED">Closed</SelectItem>
      </SelectContent>
    </Select>
  );
}