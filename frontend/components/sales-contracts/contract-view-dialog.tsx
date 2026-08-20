"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Separator } from "@/components/ui/separator";

import { StatusBadge } from "./status-badge";

import type { SalesContract } from "@/types/sales-contract";

interface ContractViewDialogProps {
  contract: SalesContract | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface DetailItemProps {
  label: string;
  value: React.ReactNode;
}

function DetailItem({
  label,
  value,
}: DetailItemProps) {
  return (
    <div className="space-y-1">
      <p className="text-sm text-muted-foreground">
        {label}
      </p>

      <div className="text-sm font-medium">
        {value}
      </div>
    </div>
  );
}

export function ContractViewDialog({
  contract,
  open,
  onOpenChange,
}: ContractViewDialogProps) {
  if (!contract) {
    return null;
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            Sales Contract Details
          </DialogTitle>

          <DialogDescription>
            View the details of sales contract{" "}
            <span className="font-medium">
              {contract.contract_no}
            </span>
            .
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-5">
            <DetailItem
              label="Contract No."
              value={contract.contract_no}
            />

            <DetailItem
              label="Status"
              value={
                <StatusBadge
                  status={contract.status}
                />
              }
            />

            <DetailItem
              label="Rate"
              value={`₹ ${Number(contract.rate).toFixed(2)}`}
            />

            <DetailItem
              label="Approx Qty (MT)"
              value={Number(
                contract.approx_qty_mt
              ).toFixed(2)}
            />
          </div>

          <Separator />

          <div>
            <h3 className="mb-4 text-sm font-semibold">
              Audit Information
            </h3>

            <div className="grid grid-cols-2 gap-5">
              <DetailItem
                label="Created By"
                value={contract.created_by.name}
              />

              <DetailItem
                label="Created At"
                value={new Date(
                  contract.created_at
                ).toLocaleString()}
              />

              <DetailItem
                label="Updated By"
                value={contract.updated_by.name}
              />

              <DetailItem
                label="Updated At"
                value={new Date(
                  contract.updated_at
                ).toLocaleString()}
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}