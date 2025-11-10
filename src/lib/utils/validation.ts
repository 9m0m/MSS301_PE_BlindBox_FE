import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(1, 'Username là bắt buộc'),
  password: z.string().min(1, 'Password là bắt buộc'),
});

export const blindBoxSchema = z.object({
  name: z.string().min(1, 'Tên Blind Box là bắt buộc'),
  categoryId: z.number().min(1, 'Category ID là bắt buộc'),
  brandId: z.number().min(1, 'Brand ID là bắt buộc'),
  rarity: z.string().min(1, 'Rarity là bắt buộc'),
  price: z.number().min(0, 'Giá phải lớn hơn hoặc bằng 0'),
  releaseDate: z.string().min(1, 'Release Date là bắt buộc'),
  stock: z.number().min(0, 'Stock phải lớn hơn hoặc bằng 0'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type BlindBoxFormData = z.infer<typeof blindBoxSchema>;
