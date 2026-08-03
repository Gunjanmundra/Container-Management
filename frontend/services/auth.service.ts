import api from "@/lib/axios";
import { LoginRequest, LoginResponse } from "@/types/auth";

export const authService = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>("/auth/login", data);
    return response.data;
  },
};