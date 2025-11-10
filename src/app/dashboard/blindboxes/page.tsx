'use client';

import { useBlindBox } from '@/lib/hooks/useBlindBox';
import { useAuthStore } from '@/lib/store/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { blindBoxSchema, BlindBoxFormData } from '@/lib/utils/validation';
import { BlindBoxDTO } from '@/types/blindbox';

export default function BlindBoxesPage() {
  const { blindBoxes, isLoading, createBlindBox, updateBlindBox, deleteBlindBox } = useBlindBox();
  const { isAdmin } = useAuthStore();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BlindBoxFormData>({
    resolver: zodResolver(blindBoxSchema),
  });

  const onSubmit = async (data: BlindBoxFormData) => {
    if (editingId) {
      await updateBlindBox({ id: editingId, data: { ...data, blindBoxId: editingId } });
    } else {
      await createBlindBox(data);
    }
    reset();
    setIsFormOpen(false);
    setEditingId(null);
  };

  const handleEdit = (blindbox: BlindBoxDTO) => {
    setEditingId(blindbox.blindBoxId || 0);
    reset({
      name: blindbox.name,
      categoryId: blindbox.categoryId,
      brandId: blindbox.brandId,
      rarity: blindbox.rarity,
      price: blindbox.price,
      releaseDate: blindbox.releaseDate,
      stock: blindbox.stock,
    });
    setIsFormOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Bạn có chắc chắn muốn xóa blind box này?')) {
      await deleteBlindBox(id);
    }
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingId(null);
    reset();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Danh sách Blind Box</h2>
        
        {isAdmin && !isFormOpen && (
          <Button
            onClick={() => setIsFormOpen(true)}
            className="flex items-center gap-2"
          >
            <Plus size={16} />
            Thêm Blind Box
          </Button>
        )}
      </div>

      {/* Form Create/Edit */}
      {isFormOpen && isAdmin && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h3 className="text-lg font-semibold mb-4">
            {editingId ? 'Chỉnh sửa Blind Box' : 'Thêm Blind Box mới'}
          </h3>
          
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Tên Blind Box"
                {...register('name')}
                error={errors.name?.message}
              />
              
              <Input
                label="Giá"
                type="number"
                step="0.01"
                {...register('price', { valueAsNumber: true })}
                error={errors.price?.message}
              />
              
              <Input
                label="Số lượng"
                type="number"
                {...register('stock', { valueAsNumber: true })}
                error={errors.stock?.message}
              />
              
              <Input
                label="Brand ID"
                type="number"
                {...register('brandId', { valueAsNumber: true })}
                error={errors.brandId?.message}
              />
              
              <Input
                label="Category ID"
                type="number"
                {...register('categoryId', { valueAsNumber: true })}
                error={errors.categoryId?.message}
              />
              
              <Input
                label="Rarity"
                {...register('rarity')}
                error={errors.rarity?.message}
                placeholder="Common, Rare, Epic..."
              />
              
              <Input
                label="Release Date"
                type="date"
                {...register('releaseDate')}
                error={errors.releaseDate?.message}
                className="md:col-span-2"
              />
            </div>

            <div className="flex gap-3 mt-6">
              <Button type="submit">
                {editingId ? 'Cập nhật' : 'Tạo mới'}
              </Button>
              <Button type="button" variant="secondary" onClick={handleCancel}>
                Hủy
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tên
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Giá
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rarity
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stock
              </th>
              {isAdmin && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hành động
                </th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {!blindBoxes || blindBoxes.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 6 : 5} className="px-6 py-4 text-center text-gray-500">
                  Không có dữ liệu
                </td>
              </tr>
            ) : (
              blindBoxes.map((blindbox: BlindBoxDTO) => (
                <tr key={blindbox.blindBoxId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {blindbox.blindBoxId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {blindbox.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${blindbox.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {blindbox.rarity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {blindbox.stock}
                  </td>
                  {isAdmin && (
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <Button
                          variant="secondary"
                          onClick={() => handleEdit(blindbox)}
                          className="flex items-center gap-1 !px-3 !py-1"
                        >
                          <Edit2 size={14} />
                          Sửa
                        </Button>
                        <Button
                          variant="danger"
                          onClick={() => handleDelete(blindbox.blindBoxId || 0)}
                          className="flex items-center gap-1 !px-3 !py-1"
                        >
                          <Trash2 size={14} />
                          Xóa
                        </Button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
