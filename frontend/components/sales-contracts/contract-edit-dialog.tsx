"use client";

import { useEffect, useState } from "react";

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
  SalesContract,
  SalesContractStatus,
  UpdateSalesContractRequest,
} from "@/types/sales-contract";

interface ContractEditDialogProps {
  contract: SalesContract | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated: () => void;
}

export function ContractEditDialog({
  contract,
  open,
  onOpenChange,
  onUpdated,
}: ContractEditDialogProps) {
  const [contract_no, setContractNo] = useState("");
  const [rate, setRate] = useState("");
  const [approx_qty_mt, setApproxQtyMt] = useState("");
  const [status, setStatus] =
    useState<SalesContractStatus>("ACTIVE");

  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!contract || !open) {
      return;
    }

    const loadContract = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const data =
          await salesContractService.getById(
            contract.id
          );

        setContractNo(data.contract_no);
        setRate(String(data.rate));
        setApproxQtyMt(
          String(data.approx_qty_mt)
        );
        setStatus(
          data.status as SalesContractStatus
        );
      } catch (error: any) {
        console.error(
          "Failed to load sales contract:",
          error
        );

        setError(
          error?.response?.data?.detail ||
            "Unable to load sales contract."
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadContract();
  }, [contract, open]);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!contract) {
      return;
    }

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

    const payload: UpdateSalesContractRequest = {
      contract_no: contract_no.trim(),
      rate: Number(rate),
      approx_qty_mt: Number(approx_qty_mt),
      status,
    };

    try {
      setIsSubmitting(true);

      await salesContractService.update(
        contract.id,
        payload
      );

      onUpdated();
    } catch (error: any) {
      console.error(
        "Failed to update sales contract:",
        error
      );

      setError(
        error?.response?.data?.detail ||
          "Unable to update sales contract. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenChange = (value: boolean) => {
    if (isSubmitting) {
      return;
    }

    onOpenChange(value);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            Edit Sales Contract
          </DialogTitle>

          <DialogDescription>
            Update the details of the sales contract.
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex min-h-40 items-center justify-center">
            <p className="text-sm text-muted-foreground">
              Loading contract...
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div className="space-y-2">
              <Label htmlFor="edit_contract_no">
                Contract No.
              </Label>

              <Input
                id="edit_contract_no"
                value={contract_no}
                onChange={(event) =>
                  setContractNo(event.target.value)
                }
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit_rate">
                Rate
              </Label>

              <Input
                id="edit_rate"
                type="number"
                min="0"
                step="0.01"
                value={rate}
                onChange={(event) =>
                  setRate(event.target.value)
                }
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit_approx_qty_mt">
                Approx Qty (MT)
              </Label>

              <Input
                id="edit_approx_qty_mt"
                type="number"
                min="0"
                step="0.01"
                value={approx_qty_mt}
                onChange={(event) =>
                  setApproxQtyMt(event.target.value)
                }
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
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="ACTIVE">
                    Active
                  </SelectItem>

                  <SelectItem value="CLOSED">
                    Closed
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
                className="cursor-pointer"
                onClick={() =>
                  handleOpenChange(false)
                }
                disabled={isSubmitting}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                className="cursor-pointer"
                disabled={
                  isSubmitting || isLoading
                }
              >
                {isSubmitting
                  ? "Saving..."
                  : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}