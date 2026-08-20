"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import salesContractService from "@/services/sales-contract.service";
import type {
  CreateSalesContractRequest,
  SalesContractStatus,
} from "@/types/sales-contract";

interface ContractDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: () => void;
}

export function ContractDialog({
  open,
  onOpenChange,
  onCreated,
}: ContractDialogProps) {
  const [contract_no, setContractNo] = useState("");
  const [rate, setRate] = useState("");
  const [approx_qty_mt, setApproxQtyMt] = useState("");
  const [status, setStatus] =
    useState<SalesContractStatus>("ACTIVE");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setContractNo("");
    setRate("");
    setApproxQtyMt("");
    setStatus("ACTIVE");
    setError(null);
  };

  const handleOpenChange = (value: boolean) => {
    if (!value && !isSubmitting) {
      resetForm();
    }

    onOpenChange(value);
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError(null);

    if (!contract_no.trim()) {
      setError("Contract No. is required.");
      return;
    }

    if (!rate || Number(rate) <= 0) {
      setError("Rate must be greater than 0.");
      return;
    }

    if (
      !approx_qty_mt ||
      Number(approx_qty_mt) <= 0
    ) {
      setError(
        "Approx Qty (MT) must be greater than 0."
      );
      return;
    }

    const payload: CreateSalesContractRequest = {
      contract_no: contract_no.trim(),
      rate: Number(rate),
      approx_qty_mt: Number(approx_qty_mt),
      status,
    };

    try {
      setIsSubmitting(true);

      await salesContractService.create(payload);

      resetForm();
      onCreated();
    } catch (error: any) {
      console.error(
        "Failed to create sales contract:",
        error
      );

      const message =
        error?.response?.data?.detail;

      setError(
        message ||
          "Unable to create sales contract. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            Create Sales Contract
          </DialogTitle>

          <DialogDescription>
            Enter the details for the new sales contract.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div className="space-y-2">
            <Label htmlFor="contract_no">
              Contract No.
            </Label>

            <Input
              id="contract_no"
              value={contract_no}
              onChange={(event) =>
                setContractNo(event.target.value)
              }
              placeholder="e.g. SC-001"
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="rate">
              Rate
            </Label>

            <Input
              id="rate"
              type="number"
              min="0"
              step="0.01"
              value={rate}
              onChange={(event) =>
                setRate(event.target.value)
              }
              placeholder="1000.00"
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="approx_qty_mt">
              Approx Qty (Metric Ton)
            </Label>

            <Input
              id="approx_qty_mt"
              type="number"
              min="0"
              step="0.01"
              value={approx_qty_mt}
              onChange={(event) =>
                setApproxQtyMt(event.target.value)
              }
              placeholder="100.00"
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label>Status</Label>

            <Select
              value={status}
              onValueChange={(value) =>
                setStatus(
                  value as SalesContractStatus
                )
              }
              disabled={isSubmitting}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="ACTIVE">
                  ACTIVE
                </SelectItem>

                <SelectItem value="CLOSED">
                  CLOSED
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {error && (
            <p className="text-sm text-destructive">
              {error}
            </p>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                handleOpenChange(false)
              }
              disabled={isSubmitting}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Creating..."
                : "Create Contract"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}