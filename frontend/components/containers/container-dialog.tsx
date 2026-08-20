"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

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

import containerService from "@/services/container.service";

import type {
  ContainerArrivalStatus,
  ContainerSize,
} from "@/types/container";

interface ContainerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: () => void;
}

interface ContainerFormData {
  container_no: string;
  description: string;
  company_name: string;

  job_no: string;
  invoice_no: string;

  pol: string;
  destination: string;

  actual_qty_mt: string;

  arrival_status: ContainerArrivalStatus;

  eta_date: string;
  actual_date: string;

  advance_payment_amount: string;
  advance_payment_date: string;

  released_date: string;
  released_amount: string;

  bl_no: string;
  boe_no: string;

  shipping_line: string;
  container_size: ContainerSize;

  remarks: string;

  free_days: string;

  claims: boolean;
}

const initialFormData: ContainerFormData = {
  container_no: "",
  description: "",
  company_name: "",

  job_no: "",
  invoice_no: "",

  pol: "",
  destination: "",

  actual_qty_mt: "",

  arrival_status: "PENDING",

  eta_date: "",
  actual_date: "",

  advance_payment_amount: "",
  advance_payment_date: "",

  released_date: "",
  released_amount: "",

  bl_no: "",
  boe_no: "",

  shipping_line: "",
  container_size: "20",

  remarks: "",

  free_days: "",

  claims: false,
};

function calculateLastDate(
  actualDate: string,
  freeDays: string
): string {
  if (!actualDate || !freeDays) {
    return "";
  }

  const days = Number(freeDays);

  if (
    !Number.isInteger(days) ||
    days < 1 ||
    days > 31
  ) {
    return "";
  }

  const date = new Date(
    `${actualDate}T00:00:00`
  );

  date.setDate(
    date.getDate() + days - 1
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
  date: string
): string {
  if (!date) {
    return "";
  }

  const [year, month, day] =
    date.split("-");

  if (!year || !month || !day) {
    return date;
  }

  return `${day}/${month}/${year}`;
}

export function ContainerDialog({
  open,
  onOpenChange,
  onCreated,
}: ContainerDialogProps) {
  const [formData, setFormData] =
    useState<ContainerFormData>(
      initialFormData
    );

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const lastDateOfContainer =
    useMemo(
      () =>
        calculateLastDate(
          formData.actual_date,
          formData.free_days
        ),
      [
        formData.actual_date,
        formData.free_days,
      ]
    );

  useEffect(() => {
    if (!open) {
      setFormData({
        ...initialFormData,
      });

      setError(null);
      setIsSubmitting(false);
    }
  }, [open]);

  const updateField = <
    K extends keyof ContainerFormData
  >(
    field: K,
    value: ContainerFormData[K]
  ) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const validateForm = (): string | null => {
    if (
      !formData.container_no.trim()
    ) {
      return "Container number is required.";
    }

    if (
      !formData.description.trim()
    ) {
      return "Description is required.";
    }

    if (
      !formData.company_name.trim()
    ) {
      return "Company name is required.";
    }

    if (!formData.actual_qty_mt) {
      return "Actual quantity is required.";
    }

    const quantity = Number(
      formData.actual_qty_mt
    );

    if (
      Number.isNaN(quantity) ||
      quantity < 0
    ) {
      return "Actual quantity must be a valid number.";
    }

    if (formData.free_days) {
      const freeDays = Number(
        formData.free_days
      );

      if (
        !Number.isInteger(freeDays) ||
        freeDays < 1 ||
        freeDays > 31
      ) {
        return "Free Days must be between 1 and 31.";
      }
    }

    if (
      formData.advance_payment_amount
    ) {
      const amount = Number(
        formData.advance_payment_amount
      );

      if (
        Number.isNaN(amount) ||
        amount < 0
      ) {
        return "Advance payment amount must be a valid number.";
      }
    }

    if (formData.released_amount) {
      const amount = Number(
        formData.released_amount
      );

      if (
        Number.isNaN(amount) ||
        amount < 0
      ) {
        return "Released amount must be a valid number.";
      }
    }

    return null;
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError(null);

    const validationError =
      validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setIsSubmitting(true);

      await containerService.create({
        container_no:
          formData.container_no.trim(),

        description:
          formData.description.trim(),

        company_name:
          formData.company_name.trim(),

        job_no:
          formData.job_no.trim() || null,

        invoice_no:
          formData.invoice_no.trim() ||
          null,

        pol:
          formData.pol.trim() || null,

        destination:
          formData.destination.trim() ||
          null,

        actual_qty_mt: Number(
          formData.actual_qty_mt
        ),

        arrival_status:
          formData.arrival_status,

        eta_date:
          formData.eta_date || null,

        actual_date:
          formData.actual_date || null,

        advance_payment_amount:
          formData
            .advance_payment_amount
            ? Number(
                formData.advance_payment_amount
              )
            : null,

        advance_payment_date:
          formData
            .advance_payment_date ||
          null,

        released_date:
          formData.released_date || null,

        released_amount:
          formData.released_amount
            ? Number(
                formData.released_amount
              )
            : null,

        bl_no:
          formData.bl_no.trim() || null,

        boe_no:
          formData.boe_no.trim() || null,

        shipping_line:
          formData.shipping_line.trim() ||
          null,

        container_size:
          formData.container_size,

        remarks:
          formData.remarks.trim() || null,

        free_days:
          formData.free_days
            ? Number(
                formData.free_days
              )
            : null,

        last_date_of_container:
          lastDateOfContainer || null,

        claims:
          formData.claims,
      });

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
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent
        className="
          max-h-[92vh]
          overflow-hidden
          p-0
          sm:max-w-5xl
        "
      >
        {/* Header */}
        <DialogHeader className="border-b px-6 py-5">
          <DialogTitle className="text-lg">
            New Container
          </DialogTitle>

          <DialogDescription>
            Add container details and shipment
            information.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="flex max-h-[calc(92vh-140px)] flex-col"
        >
          {/* Scrollable content */}
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">

            {/* Container Information */}
            <section className="rounded-lg border bg-muted/20 p-4">
              <div className="mb-4">
                <h3 className="text-sm font-semibold">
                  Container Information
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Basic container and supplier
                  information.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="container_no">
                    Container No. *
                  </Label>

                  <Input
                    id="container_no"
                    value={
                      formData.container_no
                    }
                    onChange={(event) =>
                      updateField(
                        "container_no",
                        event.target.value
                      )
                    }
                    placeholder="MSCU1234567"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="container_size">
                    Size *
                  </Label>

                  <Select
                    value={
                      formData.container_size
                    }
                    onValueChange={(value) =>
                      updateField(
                        "container_size",
                        value as ContainerSize
                      )
                    }
                  >
                    <SelectTrigger id="container_size">
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="20">
                        20
                      </SelectItem>

                      <SelectItem value="40">
                        40
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">
                    Description *
                  </Label>

                  <Input
                    id="description"
                    value={
                      formData.description
                    }
                    onChange={(event) =>
                      updateField(
                        "description",
                        event.target.value
                      )
                    }
                    placeholder="Material Name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company_name">
                    Company Name *
                  </Label>

                  <Input
                    id="company_name"
                    value={
                      formData.company_name
                    }
                    onChange={(event) =>
                      updateField(
                        "company_name",
                        event.target.value
                      )
                    }
                    placeholder="Supplier"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="job_no">
                    Job No.
                  </Label>

                  <Input
                    id="job_no"
                    value={formData.job_no}
                    onChange={(event) =>
                      updateField(
                        "job_no",
                        event.target.value
                      )
                    }
                    placeholder="CHA Job No."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="invoice_no">
                    Invoice No.
                  </Label>

                  <Input
                    id="invoice_no"
                    value={
                      formData.invoice_no
                    }
                    onChange={(event) =>
                      updateField(
                        "invoice_no",
                        event.target.value
                      )
                    }
                    placeholder="Invoice No."
                  />
                </div>
              </div>
            </section>

            {/* Shipment Information */}
            <section className="rounded-lg border bg-muted/20 p-4">
              <div className="mb-4">
                <h3 className="text-sm font-semibold">
                  Shipment Information
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Shipping, port and document
                  information.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="shipping_line">
                    Shipping Line
                  </Label>

                  <Input
                    id="shipping_line"
                    value={
                      formData.shipping_line
                    }
                    onChange={(event) =>
                      updateField(
                        "shipping_line",
                        event.target.value
                      )
                    }
                    placeholder="Shipping Company"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pol">
                    Port of Loading (POL)
                  </Label>

                  <Input
                    id="pol"
                    value={formData.pol}
                    onChange={(event) =>
                      updateField(
                        "pol",
                        event.target.value
                      )
                    }
                    placeholder="Port of Loading"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="destination">
                    Destination
                  </Label>

                  <Input
                    id="destination"
                    value={
                      formData.destination
                    }
                    onChange={(event) =>
                      updateField(
                        "destination",
                        event.target.value
                      )
                    }
                    placeholder="Destination"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bl_no">
                    Bill of Lading (BL No.)
                  </Label>

                  <Input
                    id="bl_no"
                    value={formData.bl_no}
                    onChange={(event) =>
                      updateField(
                        "bl_no",
                        event.target.value
                      )
                    }
                    placeholder="BL Number"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="boe_no">
                    Bill of Entry (BOE No.)
                  </Label>

                  <Input
                    id="boe_no"
                    value={formData.boe_no}
                    onChange={(event) =>
                      updateField(
                        "boe_no",
                        event.target.value
                      )
                    }
                    placeholder="BOE Number"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="actual_qty_mt">
                    Actual Qty (Metric Ton) *
                  </Label>

                  <Input
                    id="actual_qty_mt"
                    type="number"
                    min="0"
                    step="0.01"
                    value={
                      formData.actual_qty_mt
                    }
                    onChange={(event) =>
                      updateField(
                        "actual_qty_mt",
                        event.target.value
                      )
                    }
                    placeholder="100.00"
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
                  Track arrival, free days and
                  container release.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label>
                    Arrival Status *
                  </Label>

                  <Select
                    value={
                      formData.arrival_status
                    }
                    onValueChange={(value) =>
                      updateField(
                        "arrival_status",
                        value as ContainerArrivalStatus
                      )
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent>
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
                </div>

                <div className="space-y-2">
                  <Label htmlFor="eta_date">
                    ETA Date
                  </Label>

                  <Input
                    id="eta_date"
                    type="date"
                    value={
                      formData.eta_date
                    }
                    onChange={(event) =>
                      updateField(
                        "eta_date",
                        event.target.value
                      )
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="actual_date">
                    Actual Date
                  </Label>

                  <Input
                    id="actual_date"
                    type="date"
                    value={
                      formData.actual_date
                    }
                    onChange={(event) =>
                      updateField(
                        "actual_date",
                        event.target.value
                      )
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="free_days">
                    Free Days
                  </Label>

                  <Input
                    id="free_days"
                    type="number"
                    min="1"
                    max="31"
                    step="1"
                    value={
                      formData.free_days
                    }
                    onChange={(event) =>
                      updateField(
                        "free_days",
                        event.target.value
                      )
                    }
                    placeholder="1 - 31"
                  />

                  <p className="text-[11px] text-muted-foreground">
                    Maximum 31 days.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>
                    Last Date of Container
                  </Label>

                  <Input
                    value={
                      formatDisplayDate(
                        lastDateOfContainer
                      )
                    }
                    readOnly
                    placeholder="Calculated automatically"
                    className="bg-muted/50 text-muted-foreground"
                  />

                  <p className="text-[11px] text-muted-foreground">
                    Actual Date + Free Days - 1
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="released_date">
                    Released Date
                  </Label>

                  <Input
                    id="released_date"
                    type="date"
                    value={
                      formData.released_date
                    }
                    onChange={(event) =>
                      updateField(
                        "released_date",
                        event.target.value
                      )
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="released_amount">
                    Released Amount
                  </Label>

                  <Input
                    id="released_amount"
                    type="number"
                    min="0"
                    step="0.01"
                    value={
                      formData.released_amount
                    }
                    onChange={(event) =>
                      updateField(
                        "released_amount",
                        event.target.value
                      )
                    }
                    placeholder="1000.00"
                  />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section className="rounded-lg border bg-muted/20 p-4">
              <div className="mb-4">
                <h3 className="text-sm font-semibold">
                  Payment Information
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Advance payment details.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="advance_payment_amount">
                    Advance Payment Amount
                  </Label>

                  <Input
                    id="advance_payment_amount"
                    type="number"
                    min="0"
                    step="0.01"
                    value={
                      formData.advance_payment_amount
                    }
                    onChange={(event) =>
                      updateField(
                        "advance_payment_amount",
                        event.target.value
                      )
                    }
                    placeholder="500.00"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="advance_payment_date">
                    Advance Payment Date
                  </Label>

                  <Input
                    id="advance_payment_date"
                    type="date"
                    value={
                      formData.advance_payment_date
                    }
                    onChange={(event) =>
                      updateField(
                        "advance_payment_date",
                        event.target.value
                      )
                    }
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
                <div className="space-y-2">
                  <Label htmlFor="remarks">
                    Remarks
                  </Label>

                  <Textarea
                    id="remarks"
                    value={formData.remarks}
                    onChange={(event) =>
                      updateField(
                        "remarks",
                        event.target.value
                      )
                    }
                    placeholder="Add notes or additional information..."
                    rows={3}
                  />
                </div>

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
                    <p className="text-sm font-medium">
                      Claim Taken
                    </p>

                    <p className="text-xs text-muted-foreground">
                      A claim has been taken
                      against this container.
                    </p>
                  </div>

                  <input
                    id="claims"
                    type="checkbox"
                    checked={formData.claims}
                    onChange={(event) =>
                      updateField(
                        "claims",
                        event.target.checked
                      )
                    }
                    className="h-4 w-4 cursor-pointer"
                  />
                </label>
              </div>
            </section>

            {error && (
              <div className="rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3">
                <p className="text-sm text-destructive">
                  {error}
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <DialogFooter className="border-t bg-muted/20 px-6 py-4">
            <Button
              type="button"
              variant="outline"
              className="cursor-pointer"
              onClick={() =>
                onOpenChange(false)
              }
              disabled={isSubmitting}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              className="cursor-pointer"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Creating..."
                : "Create Container"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}