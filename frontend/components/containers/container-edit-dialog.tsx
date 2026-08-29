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
import salesContractService from "@/services/sales-contract.service";

import type {
  Container,
  ContainerArrivalStatus,
  ContainerSize,
} from "@/types/container";

import type { SalesContract } from "@/types/sales-contract";

interface ContainerEditDialogProps {
  container: Container | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated: () => void;
}

interface ContainerFormData {
  sales_contract_id: number;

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

function toDateInputValue(
  value: string | null
): string {
  if (!value) {
    return "";
  }

  return value.substring(0, 10);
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

function createFormData(
  container: Container
): ContainerFormData {
  return {
    sales_contract_id:
      container.sales_contract_id,

    container_no:
      container.container_no,

    description:
      container.description,

    company_name:
      container.company_name,

    job_no:
      container.job_no ?? "",

    invoice_no:
      container.invoice_no ?? "",

    pol:
      container.pol ?? "",

    destination:
      container.destination ?? "",

    actual_qty_mt:
      String(container.actual_qty_mt),

    arrival_status:
      container.arrival_status,

    eta_date:
      toDateInputValue(
        container.eta_date
      ),

    actual_date:
      toDateInputValue(
        container.actual_date
      ),

    advance_payment_amount:
      container.advance_payment_amount !==
      null
        ? String(
            container.advance_payment_amount
          )
        : "",

    advance_payment_date:
      toDateInputValue(
        container.advance_payment_date
      ),

    released_date:
      toDateInputValue(
        container.released_date
      ),

    released_amount:
      container.released_amount !==
      null
        ? String(
            container.released_amount
          )
        : "",

    bl_no:
      container.bl_no ?? "",

    boe_no:
      container.boe_no ?? "",

    shipping_line:
      container.shipping_line ?? "",

    container_size:
      container.container_size,

    remarks:
      container.remarks ?? "",

    free_days:
      container.free_days !== null
        ? String(container.free_days)
        : "",

    claims:
      container.claims,
  };
}

export function ContainerEditDialog({
  container,
  open,
  onOpenChange,
  onUpdated,
}: ContainerEditDialogProps) {
  const [
    formData,
    setFormData,
  ] = useState<ContainerFormData | null>(
    null
  );

  const [
    salesContracts,
    setSalesContracts,
  ] = useState<SalesContract[]>([]);

  const [
    isLoadingContracts,
    setIsLoadingContracts,
  ] = useState(false);

  const [
    isSubmitting,
    setIsSubmitting,
  ] = useState(false);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    if (!container || !open) {
      if (!open) {
        setFormData(null);
        setError(null);
        setIsSubmitting(false);
        setSalesContracts([]);
      }

      return;
    }

    setFormData(
      createFormData(container)
    );

    setError(null);

    const loadSalesContracts =
      async () => {
        try {
          setIsLoadingContracts(true);

          const data =
            await salesContractService.getAll();

          const activeContracts =
            data.filter(
              (contract) =>
                contract.status ===
                "ACTIVE"
            );

          /*
           * Keep the currently selected
           * contract available even if it
           * is CLOSED.
           */
          const currentContract =
            data.find(
              (contract) =>
                contract.id ===
                container.sales_contract_id
            );

          const contracts =
            currentContract &&
            !activeContracts.some(
              (contract) =>
                contract.id ===
                currentContract.id
            )
              ? [
                  currentContract,
                  ...activeContracts,
                ]
              : activeContracts;

          setSalesContracts(
            contracts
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
  }, [container, open]);

  const lastDateOfContainer =
    useMemo(() => {
      if (!formData) {
        return "";
      }

      return calculateLastDate(
        formData.actual_date,
        formData.free_days
      );
    }, [
      formData?.actual_date,
      formData?.free_days,
    ]);

  const updateField = <
    K extends keyof ContainerFormData
  >(
    field: K,
    value: ContainerFormData[K]
  ) => {
    setFormData((current) => {
      if (!current) {
        return current;
      }

      return {
        ...current,
        [field]: value,
      };
    });
  };

  const validateForm = (): string | null => {
    if (!formData) {
      return "Container data is unavailable.";
    }

    if (!formData.sales_contract_id) {
      return "Sales contract is required.";
    }

    if (!formData.container_no.trim()) {
      return "Container number is required.";
    }

    if (!formData.description.trim()) {
      return "Description is required.";
    }

    if (!formData.company_name.trim()) {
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

    if (!container || !formData) {
      return;
    }

    setError(null);

    const validationError =
      validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setIsSubmitting(true);

      await containerService.update(
        container.id,
        {
          sales_contract_id:
            formData.sales_contract_id,

          container_no:
            formData.container_no.trim(),

          description:
            formData.description.trim(),

          company_name:
            formData.company_name.trim(),

          job_no:
            formData.job_no.trim() ||
            null,

          invoice_no:
            formData.invoice_no.trim() ||
            null,

          pol:
            formData.pol.trim() ||
            null,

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
            formData.advance_payment_amount
              ? Number(
                  formData.advance_payment_amount
                )
              : null,

          advance_payment_date:
            formData.advance_payment_date ||
            null,

          released_date:
            formData.released_date ||
            null,

          released_amount:
            formData.released_amount
              ? Number(
                  formData.released_amount
                )
              : null,

          bl_no:
            formData.bl_no.trim() ||
            null,

          boe_no:
            formData.boe_no.trim() ||
            null,

          shipping_line:
            formData.shipping_line.trim() ||
            null,

          container_size:
            formData.container_size,

          remarks:
            formData.remarks.trim() ||
            null,

          free_days:
            formData.free_days
              ? Number(
                  formData.free_days
                )
              : null,

          claims:
            formData.claims,
        }
      );

      onUpdated();
    } catch (error) {
      console.error(
        "Failed to update container:",
        error
      );

      setError(
        "Unable to update container. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!container || !formData) {
    return null;
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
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
          <DialogTitle className="text-lg">
            Edit Container
          </DialogTitle>

          <DialogDescription>
            Update container details and
            shipment information.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="flex max-h-[calc(92vh-140px)] flex-col"
        >
          {/* Scrollable Body */}
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">

            {/* Sales Contract */}
            <section className="rounded-lg border bg-muted/20 p-4">
              <div className="mb-4">
                <h3 className="text-sm font-semibold">
                  Sales Contract
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Select the sales contract
                  under which this container
                  is registered.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-sales_contract">
                  Sales Contract *
                </Label>

                <Select
                  value={
                    formData.sales_contract_id
                      ? String(
                          formData.sales_contract_id
                        )
                      : ""
                  }
                  onValueChange={(value) =>
                    updateField(
                      "sales_contract_id",
                      Number(value)
                    )
                  }
                  disabled={
                    isLoadingContracts ||
                    isSubmitting
                  }
                >
                  <SelectTrigger
                    id="edit-sales_contract"
                    className="w-full"
                  >
                    <SelectValue
                      placeholder={
                        isLoadingContracts
                          ? "Loading contracts..."
                          : "Select sales contract"
                      }
                    >
                      {
                        salesContracts.find(
                          (contract) =>
                            contract.id ===
                            formData.sales_contract_id
                        )?.contract_no
                      }
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent>
                    {salesContracts.map(
                      (contract) => (
                        <SelectItem
                          key={contract.id}
                          value={String(
                            contract.id
                          )}
                        >
                          {contract.contract_no}

                          {contract.status ===
                          "CLOSED"
                            ? " (Closed)"
                            : ""}
                        </SelectItem>
                      )
                    )}
                  </SelectContent>
                </Select>
              </div>
            </section>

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

              <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">

                {/* Container No */}
                <div className="space-y-2">
                  <Label htmlFor="edit-container_no">
                    Container No. *
                  </Label>

                  <Input
                    id="edit-container_no"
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
                    disabled={isSubmitting}
                    required
                  />
                </div>

                {/* Size */}
                <div className="space-y-2">
                  <Label htmlFor="edit-container_size">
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
                    disabled={isSubmitting}
                  >
                    <SelectTrigger
                      id="edit-container_size"
                    >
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

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="edit-description">
                    Description *
                  </Label>

                  <Input
                    id="edit-description"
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
                    disabled={isSubmitting}
                    required
                  />
                </div>

                {/* Company */}
                <div className="space-y-2">
                  <Label htmlFor="edit-company_name">
                    Company Name *
                  </Label>

                  <Input
                    id="edit-company_name"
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
                    disabled={isSubmitting}
                    required
                  />
                </div>

                {/* Job */}
                <div className="space-y-2">
                  <Label htmlFor="edit-job_no">
                    Job No.
                  </Label>

                  <Input
                    id="edit-job_no"
                    value={
                      formData.job_no
                    }
                    onChange={(event) =>
                      updateField(
                        "job_no",
                        event.target.value
                      )
                    }
                    placeholder="CHA Job No."
                    disabled={isSubmitting}
                  />
                </div>

                {/* Invoice */}
                <div className="space-y-2">
                  <Label htmlFor="edit-invoice_no">
                    Invoice No.
                  </Label>

                  <Input
                    id="edit-invoice_no"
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
                    disabled={isSubmitting}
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

              <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">

                {/* POL */}
                <div className="space-y-2">
                  <Label htmlFor="edit-pol">
                    Port of Loading (POL)
                  </Label>

                  <Input
                    id="edit-pol"
                    value={formData.pol}
                    onChange={(event) =>
                      updateField(
                        "pol",
                        event.target.value
                      )
                    }
                    placeholder="Port of Loading"
                    disabled={isSubmitting}
                  />
                </div>

                {/* Destination */}
                <div className="space-y-2">
                  <Label htmlFor="edit-destination">
                    Destination
                  </Label>

                  <Input
                    id="edit-destination"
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
                    disabled={isSubmitting}
                  />
                </div>

                {/* Shipping Line */}
                <div className="space-y-2">
                  <Label htmlFor="edit-shipping_line">
                    Shipping Line
                  </Label>

                  <Input
                    id="edit-shipping_line"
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
                    disabled={isSubmitting}
                  />
                </div>

                {/* BL */}
                <div className="space-y-2">
                  <Label htmlFor="edit-bl_no">
                    Bill of Lading (BL No.)
                  </Label>

                  <Input
                    id="edit-bl_no"
                    value={formData.bl_no}
                    onChange={(event) =>
                      updateField(
                        "bl_no",
                        event.target.value
                      )
                    }
                    placeholder="BL Number"
                    disabled={isSubmitting}
                  />
                </div>

                {/* BOE */}
                <div className="space-y-2">
                  <Label htmlFor="edit-boe_no">
                    Bill of Entry (BOE No.)
                  </Label>

                  <Input
                    id="edit-boe_no"
                    value={formData.boe_no}
                    onChange={(event) =>
                      updateField(
                        "boe_no",
                        event.target.value
                      )
                    }
                    placeholder="BOE Number"
                    disabled={isSubmitting}
                  />
                </div>

                {/* Quantity */}
                <div className="space-y-2">
                  <Label htmlFor="edit-actual_qty_mt">
                    Actual Qty (Metric Ton) *
                  </Label>

                  <Input
                    id="edit-actual_qty_mt"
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
                    disabled={isSubmitting}
                    required
                  />
                </div>
              </div>
            </section>

            {/* Arrival & Container Release */}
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

              <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">

                {/* Status */}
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
                    disabled={isSubmitting}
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

                {/* ETA */}
                <div className="space-y-2">
                  <Label htmlFor="edit-eta_date">
                    ETA Date
                  </Label>

                  <Input
                    id="edit-eta_date"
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
                    disabled={isSubmitting}
                  />
                </div>

                {/* Actual Date */}
                <div className="space-y-2">
                  <Label htmlFor="edit-actual_date">
                    Actual Date
                  </Label>

                  <Input
                    id="edit-actual_date"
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
                    disabled={isSubmitting}
                  />
                </div>

                {/* Free Days */}
                <div className="space-y-2">
                  <Label htmlFor="edit-free_days">
                    Free Days
                  </Label>

                  <Input
                    id="edit-free_days"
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
                    disabled={isSubmitting}
                  />

                  <p className="text-[11px] text-muted-foreground">
                    Maximum 31 days.
                  </p>
                </div>

                {/* Last Date */}
                <div className="space-y-2">
                  <Label>
                    Last Date of Container
                  </Label>

                  <Input
                    value={formatDisplayDate(
                      lastDateOfContainer
                    )}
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
                  <Label htmlFor="edit-released_date">
                    Released Date
                  </Label>

                  <Input
                    id="edit-released_date"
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
                    disabled={isSubmitting}
                  />
                </div>

                {/* Released Amount */}
                <div className="space-y-2">
                  <Label htmlFor="edit-released_amount">
                    Released Amount
                  </Label>

                  <Input
                    id="edit-released_amount"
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
                    disabled={isSubmitting}
                  />
                </div>
              </div>
            </section>

            {/* Payment Information */}
            <section className="rounded-lg border bg-muted/20 p-4">
              <div className="mb-4">
                <h3 className="text-sm font-semibold">
                  Payment Information
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Advance payment details.
                </p>
              </div>

              <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">

                {/* Advance Amount */}
                <div className="space-y-2">
                  <Label htmlFor="edit-advance_payment_amount">
                    Advance Payment Amount
                  </Label>

                  <Input
                    id="edit-advance_payment_amount"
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
                    disabled={isSubmitting}
                  />
                </div>

                {/* Advance Date */}
                <div className="space-y-2">
                  <Label htmlFor="edit-advance_payment_date">
                    Advance Payment Date
                  </Label>

                  <Input
                    id="edit-advance_payment_date"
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
                    disabled={isSubmitting}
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
                  <Label htmlFor="edit-remarks">
                    Remarks
                  </Label>

                  <Textarea
                    id="edit-remarks"
                    value={
                      formData.remarks
                    }
                    onChange={(event) =>
                      updateField(
                        "remarks",
                        event.target.value
                      )
                    }
                    placeholder="Add notes or additional information..."
                    rows={4}
                    disabled={isSubmitting}
                  />
                </div>

                {/* Claims */}
                <label
                  htmlFor="edit-claims"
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
                    id="edit-claims"
                    type="checkbox"
                    checked={
                      formData.claims
                    }
                    onChange={(event) =>
                      updateField(
                        "claims",
                        event.target.checked
                      )
                    }
                    disabled={isSubmitting}
                    className="h-4 w-4 cursor-pointer"
                  />
                </label>
              </div>
            </section>

            {/* Error */}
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
              disabled={
                isSubmitting ||
                isLoadingContracts
              }
            >
              {isSubmitting
                ? "Saving..."
                : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}