"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { StatusBadge } from "./status-badge";

import type { Container } from "@/types/container";

interface ContainerViewDialogProps {
  container: Container | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface DetailItemProps {
  label: string;
  value: string | number | null | undefined;
}

function DetailItem({
  label,
  value,
}: DetailItemProps) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium text-muted-foreground">
        {label}
      </p>

      <p className="text-sm font-medium">
        {value === null ||
        value === undefined ||
        value === ""
          ? "-"
          : value}
      </p>
    </div>
  );
}

function formatDate(
  value: string | null
): string {
  if (!value) {
    return "-";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString(
    "en-GB"
  );
}

function formatAmount(
  value: number | null
): string {
  if (
    value === null ||
    value === undefined
  ) {
    return "-";
  }

  return Number(value).toFixed(2);
}

export function ContainerViewDialog({
  container,
  open,
  onOpenChange,
}: ContainerViewDialogProps) {
  if (!container) {
    return null;
  }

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
        <DialogHeader className="border-b px-6 py-5">
          <div className="flex items-center gap-3">
            <div>
              <DialogTitle className="text-lg">
                {container.container_no}
              </DialogTitle>

              <DialogDescription>
                Container and shipment details
              </DialogDescription>
            </div>

            <StatusBadge
              status={
                container.arrival_status
              }
            />
          </div>
        </DialogHeader>

        <div className="max-h-[calc(92vh-110px)] space-y-5 overflow-y-auto px-6 py-5">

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

            <div className="grid gap-5 md:grid-cols-3">

              <DetailItem
                label="Sales Contract"
                value={
                  container.sales_contract_no
                }
              />

              <DetailItem
                label="Container No."
                value={
                  container.container_no
                }
              />

              <DetailItem
                label="Container Size"
                value={`${container.container_size}`}
              />

              <DetailItem
                label="Description"
                value={
                  container.description
                }
              />

              <DetailItem
                label="Company Name"
                value={
                  container.company_name
                }
              />

              <DetailItem
                label="Job No."
                value={container.job_no}
              />

              <DetailItem
                label="Invoice No."
                value={
                  container.invoice_no
                }
              />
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

            <div className="grid gap-5 md:grid-cols-3">
              <DetailItem
                label="Shipping Line"
                value={
                  container.shipping_line
                }
              />

              <DetailItem
                label="Port of Loading (POL)"
                value={container.pol}
              />

              <DetailItem
                label="Destination"
                value={
                  container.destination
                }
              />

              <DetailItem
                label="Bill of Lading (BL No.)"
                value={container.bl_no}
              />

              <DetailItem
                label="Bill of Entry (BOE No.)"
                value={container.boe_no}
              />

              <DetailItem
                label="Actual Qty (Metric Ton)"
                value={Number(
                  container.actual_qty_mt
                ).toFixed(2)}
              />
            </div>
          </section>

          {/* Arrival & Release */}

          <section className="rounded-lg border bg-muted/20 p-4">
            <div className="mb-4">
              <h3 className="text-sm font-semibold">
                Arrival & Container Release
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                Arrival, free days and release
                information.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Arrival Status
                </p>

                <StatusBadge
                  status={
                    container.arrival_status
                  }
                />
              </div>

              <DetailItem
                label="ETA Date"
                value={formatDate(
                  container.eta_date
                )}
              />

              <DetailItem
                label="Actual Date"
                value={formatDate(
                  container.actual_date
                )}
              />

              <DetailItem
                label="Free Days"
                value={container.free_days}
              />

              <DetailItem
                label="Last Date of Container"
                value={formatDate(
                  container.last_date_of_container
                )}
              />

              <DetailItem
                label="Released Date"
                value={formatDate(
                  container.released_date
                )}
              />

              <DetailItem
                label="Released Amount"
                value={formatAmount(
                  container.released_amount
                )}
              />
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

            <div className="grid gap-5 md:grid-cols-3">
              <DetailItem
                label="Advance Payment Amount"
                value={formatAmount(
                  container.advance_payment_amount
                )}
              />

              <DetailItem
                label="Advance Payment Date"
                value={formatDate(
                  container.advance_payment_date
                )}
              />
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

            <div className="space-y-5">
              <DetailItem
                label="Remarks"
                value={container.remarks}
              />

              <div className="flex items-center justify-between rounded-md border bg-background px-4 py-3">
                <div>
                  <p className="text-sm font-medium">
                    Claim Taken
                  </p>

                  <p className="text-xs text-muted-foreground">
                    Whether a claim has been
                    taken against this container.
                  </p>
                </div>

                <span
                  className={
                    container.claims
                      ? "text-sm font-medium"
                      : "text-sm text-muted-foreground"
                  }
                >
                  {container.claims
                    ? "Yes"
                    : "No"}
                </span>
              </div>
            </div>
          </section>

          {/* Future Modules */}

          <section className="rounded-lg border border-dashed p-4">
            <div>
              <h3 className="text-sm font-semibold">
                Documents & Tracking
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                Documents and live shipment
                tracking will be available here
                in the next modules.
              </p>
            </div>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}