import axios from "axios";
import type { User, CreateUserDTO, UpdateUserDTO } from "../types/User";


const api = axios.create({
baseURL: "https://692c725bc829d464006f987a.mockapi.io/api/v1/users",
});


export const userApi = {
list: (params?: { page?: number; limit?: number; search?: string }) => api.get<User[]>("/", { params }),
get: (id: string) => api.get<User>(`/${id}`),
create: (data: CreateUserDTO) => api.post<User>("/", data),
update: (id: string, data: UpdateUserDTO) => api.put<User>(`/${id}`, data),
delete: (id: string) => api.delete(`/${id}`),
};