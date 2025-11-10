'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blindboxApi } from '@/lib/api/blindbox';
import { CreateBlindBoxRequest, UpdateBlindBoxRequest } from '@/types/blindbox';
import { toast } from 'sonner';

export const useBlindBox = () => {
  const queryClient = useQueryClient();

  // GET all blind boxes
  const { data: blindBoxes, isLoading, error } = useQuery({
    queryKey: ['blindboxes'],
    queryFn: blindboxApi.getAll,
  });

  // CREATE mutation
  const createMutation = useMutation({
    mutationFn: (data: CreateBlindBoxRequest) => blindboxApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blindboxes'] });
      toast.success('Tạo Blind Box thành công!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data || 'Tạo Blind Box thất bại');
    },
  });

  // UPDATE mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateBlindBoxRequest }) =>
      blindboxApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blindboxes'] });
      toast.success('Cập nhật Blind Box thành công!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data || 'Cập nhật Blind Box thất bại');
    },
  });

  // DELETE mutation
  const deleteMutation = useMutation({
    mutationFn: (id: number) => blindboxApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blindboxes'] });
      toast.success('Xóa Blind Box thành công!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data || 'Xóa Blind Box thất bại');
    },
  });

  return {
    blindBoxes,
    isLoading,
    error,
    createBlindBox: createMutation.mutate,
    updateBlindBox: updateMutation.mutate,
    deleteBlindBox: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
};
