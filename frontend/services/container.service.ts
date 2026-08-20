import api from "@/lib/axios";

import type { Container } from "@/types/container";

const containerService = {
  async getAll(): Promise<Container[]> {
    const response =
      await api.get<Container[]>(
        "/containers"
      );

    return response.data;
  },

  async getById(
    id: string
  ): Promise<Container> {
    const response =
      await api.get<Container>(
        `/containers/${id}`
      );

    return response.data;
  },

  async create(
    data: Partial<Container>
  ): Promise<Container> {
    const response =
      await api.post<Container>(
        "/containers",
        data
      );

    return response.data;
  },

  async update(
    id: string,
    data: Partial<Container>
  ): Promise<Container> {
    const response =
      await api.put<Container>(
        `/containers/${id}`,
        data
      );

    return response.data;
  },
};

export default containerService;