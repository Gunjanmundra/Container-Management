import api from "@/lib/axios";

import type {
  Container,
  CreateContainerRequest,
  UpdateContainerRequest,
} from "@/types/container";

class ContainerService {
  async getAll(
    search?: string,
    arrivalStatus?: string,
    salesContractId?: number
  ): Promise<Container[]> {
    const response = await api.get<Container[]>(
      "/containers",
      {
        params: {
          ...(search
            ? { search }
            : {}),

          ...(arrivalStatus
            ? {
                arrival_status:
                  arrivalStatus,
              }
            : {}),

          ...(salesContractId
            ? {
                sales_contract_id:
                  salesContractId,
              }
            : {}),
        },
      }
    );

    return response.data;
  }

  async getById(
    id: number
  ): Promise<Container> {
    const response =
      await api.get<Container>(
        `/containers/${id}`
      );

    return response.data;
  }

  async create(
    payload: CreateContainerRequest
  ): Promise<Container> {
    const response =
      await api.post<Container>(
        "/containers",
        payload
      );

    return response.data;
  }

  async update(
    id: number,
    payload: UpdateContainerRequest
  ): Promise<Container> {
    const response =
      await api.put<Container>(
        `/containers/${id}`,
        payload
      );

    return response.data;
  }

  async deactivate(
    id: number
  ): Promise<void> {
    await api.patch(
      `/containers/${id}/deactivate`
    );
  }
}

export default new ContainerService();