import api from "@/lib/axios";
import {
  SalesContract,
  CreateSalesContractRequest,
  UpdateSalesContractRequest,
} from "@/types/sales-contract";

class SalesContractService {
  async getAll(): Promise<SalesContract[]> {
    const response = await api.get("/sales-contracts");
    return response.data;
  }

  async getById(id: number): Promise<SalesContract> {
    const response = await api.get(`/sales-contracts/${id}`);
    return response.data;
  }

  async create(
    payload: CreateSalesContractRequest
  ): Promise<SalesContract> {
    const response = await api.post("/sales-contracts", payload);
    return response.data;
  }

  async update(
    id: number,
    payload: UpdateSalesContractRequest
  ): Promise<SalesContract> {
    const response = await api.put(`/sales-contracts/${id}`, payload);
    return response.data;
  }

  async delete(id: number): Promise<void> {
    await api.delete(`/sales-contracts/${id}`);
  }
}

export default new SalesContractService();