export type SalesContractStatus = "ACTIVE" | "CLOSED";

export interface UserSummary {
  id: number;
  name: string;
}

export interface SalesContract {
  id: number;
  contract_no: string;
  rate: number;
  approx_qty_mt: number;
  status: SalesContractStatus;

  created_by: UserSummary;
  created_at: string;

  updated_by: UserSummary;
  updated_at: string;
}

export interface CreateSalesContractRequest {
  contract_no: string;
  rate: number;
  approx_qty_mt: number;
  status: SalesContractStatus;
}

export interface UpdateSalesContractRequest
  extends CreateSalesContractRequest {}