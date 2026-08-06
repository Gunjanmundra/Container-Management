export type SalesContractStatus = "OPEN" | "CLOSED";

export interface UserSummary {
  id: string;
  name: string;
}

export interface SalesContract {
  id: string;
  contractNo: string;
  rate: number;
  approxQtyMt: number;
  status: SalesContractStatus;
  containerCount: number;

  createdBy: UserSummary;
  createdAt: string;

  updatedBy?: UserSummary;
  updatedAt: string;
}

export interface CreateSalesContractRequest {
  contractNo: string;
  rate: number;
  approxQtyMt: number;
  status: SalesContractStatus;
}

export interface UpdateSalesContractRequest
  extends CreateSalesContractRequest {}