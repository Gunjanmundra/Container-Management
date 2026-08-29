"use client";

import { useEffect, useMemo, useState } from "react";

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
import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import salesContractService from "@/services/sales-contract.service";
import containerService from "@/services/container.service";

import type { SalesContract } from "@/types/sales-contract";

import type {
  ContainerArrivalStatus,
  ContainerSize,
  CreateContainerRequest,
} from "@/types/container";

interface ContainerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: () => void;
}

const initialForm: CreateContainerRequest = {
  sales_contract_id: 0,

  container_no: "",
  description: "",
  company_name: "",

  job_no: "",
  invoice_no: "",

  pol: "",
  destination: "",

  actual_qty_mt: 0,

  arrival_status: "PENDING",

  eta_date: null,
  actual_date: null,

  advance_payment_amount: null,
  advance_payment_date: null,

  released_date: null,
  released_amount: null,

  bl_no: "",
  boe_no: "",

  shipping_line: "",

  container_size: "20",

  remarks: "",

  free_days: null,

  claims: false,
};

function calculateLastDate(
  actualDate: string | null,
  freeDays: number | null
): string {
  if (!actualDate || !freeDays) {
    return "";
  }

  if (
    freeDays < 1 ||
    freeDays > 31
  ) {
    return "";
  }

  const date = new Date(
    `${actualDate}T00:00:00`
  );

  date.setDate(
    date.getDate() + freeDays - 1
  );

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDisplayDate(
  value: string
): string {
  if (!value) {
    return "";
  }

  const [year, month, day] =
    value.split("-");

  if (!year || !month || !day) {
    return value;
  }

  return `${day}-${month}-${year}`;
}

export function ContainerDialog({
  open,
  onOpenChange,
  onCreated,
}: ContainerDialogProps) {
  const [form, setForm] =
    useState<CreateContainerRequest>(
      initialForm
    );

  const [
    salesContracts,
    setSalesContracts,
  ] = useState<SalesContract[]>([]);

  const [
    isLoadingContracts,
    setIsLoadingContracts,
  ] = useState(false);

  const [isSaving, setIsSaving] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const loadSalesContracts =
      async () => {
        try {
          setIsLoadingContracts(true);
          setError(null);

          const data =
            await salesContractService.getAll();

          const activeContracts =
            data.filter(
              (contract) =>
                contract.status === "ACTIVE"
            );

          setSalesContracts(
            activeContracts
          );
        } catch (error) {
          console.error(
            "Failed to load sales contracts:",
            error
          );

          setError(
            "Unable to load sales contracts."
          );
        } finally {
          setIsLoadingContracts(false);
        }
      };

    loadSalesContracts();
  }, [open]);

  const lastDateOfContainer =
    useMemo(() => {
      return calculateLastDate(
        form.actual_date,
        form.free_days
      );
    }, [
      form.actual_date,
      form.free_days,
    ]);

  const updateField = <
    K extends keyof CreateContainerRequest
  >(
    field: K,
    value: CreateContainerRequest[K]
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setForm({
      ...initialForm,
    });

    setError(null);
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!form.sales_contract_id) {
      setError(
        "Please select a sales contract."
      );
      return;
    }

    if (!form.container_no.trim()) {
      setError(
        "Container number is required."
      );
      return;
    }

    if (!form.description.trim()) {
      setError(
        "Description is required."
      );
      return;
    }

    if (!form.company_name.trim()) {
      setError(
        "Company name is required."
      );
      return;
    }

    if (
      !form.actual_qty_mt ||
      Number(form.actual_qty_mt) <= 0
    ) {
      setError(
        "Actual quantity must be greater than 0."
      );
      return;
    }

    if (
      form.free_days !== null &&
      (form.free_days < 1 ||
        form.free_days > 31)
    ) {
      setError(
        "Free Days must be between 1 and 31."
      );
      return;
    }

    try {
      setIsSaving(true);
      setError(null);

      await containerService.create({
        ...form,

        container_no:
          form.container_no.trim(),

        description:
          form.description.trim(),

        company_name:
          form.company_name.trim(),

        job_no:
          form.job_no?.trim() || null,

        invoice_no:
          form.invoice_no?.trim() || null,

        pol:
          form.pol?.trim() || null,

        destination:
          form.destination?.trim() ||
          null,

        bl_no:
          form.bl_no?.trim() || null,

        boe_no:
          form.boe_no?.trim() || null,

        shipping_line:
          form.shipping_line?.trim() ||
          null,

        remarks:
          form.remarks?.trim() || null,

        actual_qty_mt: Number(
          form.actual_qty_mt
        ),

        advance_payment_amount:
          form.advance_payment_amount !==
          null
            ? Number(
                form.advance_payment_amount
              )
            : null,

        released_amount:
          form.released_amount !== null
            ? Number(
                form.released_amount
              )
            : null,
      });

      resetForm();

      onCreated();
    } catch (error) {
      console.error(
        "Failed to create container:",
        error
      );

      setError(
        "Unable to create container. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenChange = (
    value: boolean
  ) => {
    if (!value && !isSaving) {
      resetForm();
    }

    onOpenChange(value);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="
    !w-[92vw]
    !max-w-6xl
    max-h-[92vh]
    overflow-hidden
    p-0
  "
      >
        {/* Header */}

        <DialogHeader className="border-b px-6 py-5">
          <DialogTitle className="text-lg">New Container</DialogTitle>

          <DialogDescription>
            Add container details and shipment information.
          </DialogDescription>
        </DialogHeader>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="flex max-h-[calc(92vh-140px)] flex-col"
        >
          {/* Scrollable Body */}

          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
            {/* Sales Contract */}

            <section className="rounded-lg border bg-muted/20 p-4">
              <div className="mb-4">
                <h3 className="text-sm font-semibold">Sales Contract</h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Select the sales contract under which this container will be
                  added.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sales_contract">Sales Contract *</Label>

                <Select
                  value={
                    form.sales_contract_id ? String(form.sales_contract_id) : ""
                  }
                  onValueChange={(value) =>
                    updateField("sales_contract_id", Number(value))
                  }
                  disabled={isLoadingContracts || isSaving}
                >
                  <SelectTrigger id="sales_contract" className="w-full">
                    <SelectValue placeholder="Select sales contract">
                      {
                        salesContracts.find(
                          (contract) => contract.id === form.sales_contract_id,
                        )?.contract_no
                      }
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent>
                    {salesContracts.map((contract) => (
                      <SelectItem key={contract.id} value={String(contract.id)}>
                        {contract.contract_no}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </section>

            {/* Container Information */}

            <section className="rounded-lg border bg-muted/20 p-4">
              <div className="mb-4">
                <h3 className="text-sm font-semibold">Container Information</h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Basic container and supplier information.
                </p>
              </div>

              <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">
                {/* Container No */}

                <div className="space-y-2">
                  <Label htmlFor="container_no">Container No. *</Label>

                  <Input
                    id="container_no"
                    value={form.container_no}
                    onChange={(event) =>
                      updateField("container_no", event.target.value)
                    }
                    placeholder="MSCU1234567"
                    disabled={isSaving}
                    required
                  />
                </div>

                {/* Size */}

                <div className="space-y-2">
                  <Label htmlFor="container_size">Size *</Label>

                  <Select
                    value={form.container_size}
                    onValueChange={(value) =>
                      updateField("container_size", value as ContainerSize)
                    }
                    disabled={isSaving}
                  >
                    <SelectTrigger id="container_size">
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="20">20</SelectItem>

                      <SelectItem value="40">40</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Description */}

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>

                  <Input
                    id="description"
                    value={form.description}
                    onChange={(event) =>
                      updateField("description", event.target.value)
                    }
                    placeholder="Material Name"
                    disabled={isSaving}
                    required
                  />
                </div>

                {/* Company */}

                <div className="space-y-2">
                  <Label htmlFor="company_name">Company Name *</Label>

                  <Input
                    id="company_name"
                    value={form.company_name}
                    onChange={(event) =>
                      updateField("company_name", event.target.value)
                    }
                    placeholder="Supplier"
                    disabled={isSaving}
                    required
                  />
                </div>

                {/* Job */}

                <div className="space-y-2">
                  <Label htmlFor="job_no">Job No.</Label>

                  <Input
                    id="job_no"
                    value={form.job_no ?? ""}
                    onChange={(event) =>
                      updateField("job_no", event.target.value)
                    }
                    placeholder="CHA Job No."
                    disabled={isSaving}
                  />
                </div>

                {/* Invoice */}

                <div className="space-y-2">
                  <Label htmlFor="invoice_no">Invoice No.</Label>

                  <Input
                    id="invoice_no"
                    value={form.invoice_no ?? ""}
                    onChange={(event) =>
                      updateField("invoice_no", event.target.value)
                    }
                    placeholder="Invoice No."
                    disabled={isSaving}
                  />
                </div>
              </div>
            </section>

            {/* Shipment Information */}

            <section className="rounded-lg border bg-muted/20 p-4">
              <div className="mb-4">
                <h3 className="text-sm font-semibold">Shipment Information</h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Shipping, port and document information.
                </p>
              </div>

              <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">
                {/* POL */}

                <div className="space-y-2">
                  <Label htmlFor="pol">Port of Loading (POL)</Label>

                  <Input
                    id="pol"
                    value={form.pol ?? ""}
                    onChange={(event) => updateField("pol", event.target.value)}
                    placeholder="Port of Loading"
                    disabled={isSaving}
                  />
                </div>

                {/* Destination */}

                <div className="space-y-2">
                  <Label htmlFor="destination">Destination</Label>

                  <Input
                    id="destination"
                    value={form.destination ?? ""}
                    onChange={(event) =>
                      updateField("destination", event.target.value)
                    }
                    placeholder="Destination"
                    disabled={isSaving}
                  />
                </div>

                {/* Shipping Line */}

                <div className="space-y-2">
                  <Label htmlFor="shipping_line">Shipping Line</Label>

                  <Input
                    id="shipping_line"
                    value={form.shipping_line ?? ""}
                    onChange={(event) =>
                      updateField("shipping_line", event.target.value)
                    }
                    placeholder="Shipping Company"
                    disabled={isSaving}
                  />
                </div>

                {/* BL */}

                <div className="space-y-2">
                  <Label htmlFor="bl_no">Bill of Lading (BL No.)</Label>

                  <Input
                    id="bl_no"
                    value={form.bl_no ?? ""}
                    onChange={(event) =>
                      updateField("bl_no", event.target.value)
                    }
                    placeholder="BL Number"
                    disabled={isSaving}
                  />
                </div>

                {/* BOE */}

                <div className="space-y-2">
                  <Label htmlFor="boe_no">Bill of Entry (BOE No.)</Label>

                  <Input
                    id="boe_no"
                    value={form.boe_no ?? ""}
                    onChange={(event) =>
                      updateField("boe_no", event.target.value)
                    }
                    placeholder="BOE Number"
                    disabled={isSaving}
                  />
                </div>

                {/* Quantity */}

                <div className="space-y-2">
                  <Label htmlFor="actual_qty_mt">
                    Actual Qty (Metric Ton) *
                  </Label>

                  <Input
                    id="actual_qty_mt"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.actual_qty_mt}
                    onChange={(event) =>
                      updateField("actual_qty_mt", Number(event.target.value))
                    }
                    placeholder="100.00"
                    disabled={isSaving}
                    required
                  />
                </div>
              </div>
            </section>

            {/* Arrival & Release */}

            <section className="rounded-lg border bg-muted/20 p-4">
              <div className="mb-4">
                <h3 className="text-sm font-semibold">
                  Arrival & Container Release
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Track arrival, free days and container release.
                </p>
              </div>

              <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">
                {/* Status */}

                <div className="space-y-2">
                  <Label>Arrival Status *</Label>

                  <Select
                    value={form.arrival_status}
                    onValueChange={(value) =>
                      updateField(
                        "arrival_status",
                        value as ContainerArrivalStatus,
                      )
                    }
                    disabled={isSaving}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="PENDING">Pending</SelectItem>

                      <SelectItem value="IN_TRANSIT">In Transit</SelectItem>

                      <SelectItem value="DELIVERED">Delivered</SelectItem>

                      <SelectItem value="DELAYED">Delayed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* ETA */}

                <div className="space-y-2">
                  <Label htmlFor="eta_date">ETA Date</Label>

                  <Input
                    id="eta_date"
                    type="date"
                    value={form.eta_date ?? ""}
                    onChange={(event) =>
                      updateField("eta_date", event.target.value || null)
                    }
                    disabled={isSaving}
                  />
                </div>

                {/* Actual Date */}

                <div className="space-y-2">
                  <Label htmlFor="actual_date">Actual Date</Label>

                  <Input
                    id="actual_date"
                    type="date"
                    value={form.actual_date ?? ""}
                    onChange={(event) =>
                      updateField("actual_date", event.target.value || null)
                    }
                    disabled={isSaving}
                  />
                </div>

                {/* Free Days */}

                <div className="space-y-2">
                  <Label htmlFor="free_days">Free Days</Label>

                  <Input
                    id="free_days"
                    type="number"
                    min="1"
                    max="31"
                    step="1"
                    value={form.free_days ?? ""}
                    onChange={(event) =>
                      updateField(
                        "free_days",
                        event.target.value ? Number(event.target.value) : null,
                      )
                    }
                    placeholder="1 - 31"
                    disabled={isSaving}
                  />

                  <p className="text-[11px] text-muted-foreground">
                    Maximum 31 days.
                  </p>
                </div>

                {/* Last Date */}

                <div className="space-y-2">
                  <Label>Last Date of Container</Label>

                  <Input
                    value={formatDisplayDate(lastDateOfContainer)}
                    readOnly
                    placeholder="Calculated automatically"
                    className="bg-muted/50 text-muted-foreground"
                  />

                  <p className="text-[11px] text-muted-foreground">
                    Actual Date + Free Days - 1
                  </p>
                </div>

                {/* Released Date */}

                <div className="space-y-2">
                  <Label htmlFor="released_date">Released Date</Label>

                  <Input
                    id="released_date"
                    type="date"
                    value={form.released_date ?? ""}
                    onChange={(event) =>
                      updateField("released_date", event.target.value || null)
                    }
                    disabled={isSaving}
                  />
                </div>

                {/* Released Amount */}

                <div className="space-y-2">
                  <Label htmlFor="released_amount">Released Amount</Label>

                  <Input
                    id="released_amount"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.released_amount ?? ""}
                    onChange={(event) =>
                      updateField(
                        "released_amount",
                        event.target.value ? Number(event.target.value) : null,
                      )
                    }
                    placeholder="1000.00"
                    disabled={isSaving}
                  />
                </div>
              </div>
            </section>

            {/* Payment Information */}

            <section className="rounded-lg border bg-muted/20 p-4">
              <div className="mb-4">
                <h3 className="text-sm font-semibold">Payment Information</h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Advance payment details.
                </p>
              </div>

              <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">
                {/* Advance Amount */}

                <div className="space-y-2">
                  <Label htmlFor="advance_payment_amount">
                    Advance Payment Amount
                  </Label>

                  <Input
                    id="advance_payment_amount"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.advance_payment_amount ?? ""}
                    onChange={(event) =>
                      updateField(
                        "advance_payment_amount",
                        event.target.value ? Number(event.target.value) : null,
                      )
                    }
                    placeholder="500.00"
                    disabled={isSaving}
                  />
                </div>

                {/* Advance Date */}

                <div className="space-y-2">
                  <Label htmlFor="advance_payment_date">
                    Advance Payment Date
                  </Label>

                  <Input
                    id="advance_payment_date"
                    type="date"
                    value={form.advance_payment_date ?? ""}
                    onChange={(event) =>
                      updateField(
                        "advance_payment_date",
                        event.target.value || null,
                      )
                    }
                    disabled={isSaving}
                  />
                </div>
              </div>
            </section>

            {/* Additional Information */}

            <section className="rounded-lg border bg-muted/20 p-4">
              <div className="mb-4">
                <h3 className="text-sm font-semibold">
                  Additional Information
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Notes and claim information.
                </p>
              </div>

              <div className="space-y-4">
                {/* Remarks */}

                <div className="space-y-2">
                  <Label htmlFor="remarks">Remarks</Label>

                  <Textarea
                    id="remarks"
                    value={form.remarks ?? ""}
                    onChange={(event) =>
                      updateField("remarks", event.target.value)
                    }
                    placeholder="Add notes or additional information..."
                    rows={4}
                    disabled={isSaving}
                  />
                </div>

                {/* Claims */}

                <label
                  htmlFor="claims"
                  className="
                    flex
                    cursor-pointer
                    items-center
                    justify-between
                    rounded-md
                    border
                    bg-background
                    px-4
                    py-3
                    transition-colors
                    hover:bg-muted/50
                  "
                >
                  <div>
                    <p className="text-sm font-medium">Claim Taken</p>

                    <p className="text-xs text-muted-foreground">
                      A claim has been taken against this container.
                    </p>
                  </div>

                  <input
                    id="claims"
                    type="checkbox"
                    checked={form.claims}
                    onChange={(event) =>
                      updateField("claims", event.target.checked)
                    }
                    disabled={isSaving}
                    className="h-4 w-4 cursor-pointer"
                  />
                </label>
              </div>
            </section>

            {/* Error */}

            {error && (
              <div className="rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}
          </div>

          {/* Footer */}

          <DialogFooter className="border-t bg-muted/20 px-6 py-4">
            <Button
              type="button"
              variant="outline"
              className="cursor-pointer"
              onClick={() => handleOpenChange(false)}
              disabled={isSaving}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              className="cursor-pointer"
              disabled={isSaving || isLoadingContracts}
            >
              {isSaving ? "Creating..." : "Create Container"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}