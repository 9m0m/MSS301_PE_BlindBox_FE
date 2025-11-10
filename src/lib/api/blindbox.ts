import axiosInstance from './axios';
import { BlindBoxDTO, CreateBlindBoxRequest, UpdateBlindBoxRequest } from '@/types/blindbox';

export const blindboxApi = {
  // GET all blind boxes
  getAll: async (): Promise<BlindBoxDTO[]> => {
    const response = await axiosInstance.get<BlindBoxDTO[]>('/api/blindboxes');
    return response.data;
  },

  // GET blind box by ID (nếu có endpoint)
  getById: async (id: number): Promise<BlindBoxDTO> => {
    const response = await axiosInstance.get<BlindBoxDTO>(`/api/blindboxes/${id}`);
    return response.data;
  },

  // POST - Create new blind box
  create: async (data: CreateBlindBoxRequest): Promise<BlindBoxDTO> => {
    const response = await axiosInstance.post<BlindBoxDTO>('/api/blindboxes', data);
    return response.data;
  },

  // PUT - Update blind box
  update: async (id: number, data: UpdateBlindBoxRequest): Promise<BlindBoxDTO> => {
    const response = await axiosInstance.put<BlindBoxDTO>(
      `/api/blindboxes/${id}`,
      data
    );
    return response.data;
  },

  // DELETE - Delete blind box
  delete: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/api/blindboxes/${id}`);
  },
};
