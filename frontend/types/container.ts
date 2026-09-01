export type ContainerArrivalStatus =
  | "PENDING"
  | "IN_TRANSIT"
  | "DELIVERED"
  | "DELAYED";

export type ContainerSize = "20" | "40";

export interface ContainerUser {
  id: number;
  name: string;
}

export interface Container {
  id: number;

  sales_contract_id: number;
  sales_contract_no: string;

  container_no: string;
  description: string;
  company_name: string;

  job_no: string | null;
  invoice_no: string | null;

  pol: string | null;
  destination: string | null;

  actual_qty_mt: number;

  arrival_status: ContainerArrivalStatus;

  eta_date: string | null;
  actual_date: string | null;

  advance_payment_amount: number | null;
  advance_payment_date: string | null;

  released_date: string | null;
  released_amount: number | null;

  bl_no: string | null;
  boe_no: string | null;

  shipping_line: string | null;
  container_size: ContainerSize;

  remarks: string | null;

  free_days: number | null;
  last_date_of_container: string | null;

  claims: boolean;

  is_active: boolean;

  created_by: ContainerUser;
  created_at: string;

  updated_by: ContainerUser;
  updated_at: string;
}

export interface ContainerPayload {
  sales_contract_id: number;

  container_no: string;
  description: string;
  company_name: string;

  job_no: string | null;
  invoice_no: string | null;

  pol: string | null;
  destination: string | null;

  actual_qty_mt: number;

  arrival_status: ContainerArrivalStatus;

  eta_date: string | null;
  actual_date: string | null;

  advance_payment_amount: number | null;
  advance_payment_date: string | null;

  released_date: string | null;
  released_amount: number | null;

  bl_no: string | null;
  boe_no: string | null;

  shipping_line: string | null;
  container_size: ContainerSize;

  remarks: string | null;

  free_days: number | null;

  claims: boolean;
}

export type CreateContainerRequest =
  ContainerPayload;

export type UpdateContainerRequest =
  ContainerPayload;