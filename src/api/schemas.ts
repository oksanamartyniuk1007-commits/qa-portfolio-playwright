import { z } from 'zod';

// Contract (schema) of API responses: if backend changes a field type
// or drops a field, the test fails with a clear message.
export const ProductSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1),
  price: z.number().nonnegative(),
  category: z.string(),
  rating: z.number().min(0).max(5),
  stock: z.number().int().nonnegative(),
});

export const ProductListSchema = z.object({
  products: z.array(ProductSchema),
  total: z.number().int(),
  skip: z.number().int(),
  limit: z.number().int(),
});

export const LoginResponseSchema = z.object({
  id: z.number(),
  username: z.string(),
  accessToken: z.string().min(10),
  refreshToken: z.string().min(10),
});
