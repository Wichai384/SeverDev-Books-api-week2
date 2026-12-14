import { z } from 'zod';

export const MenuCategorySchema = z.enum([
  'rice', 'noodle', 'drink', 'dessert',
]);

const MenuFieldsSchema = z.object({
  name: z.string().trim().min(1).max(120),
  shop: z.string().trim().min(1).max(60),
  category: MenuCategorySchema,
  price: z.number().int().min(10).max(500),
  spicyLevel: z.number().int().min(0).max(5),
});

export const CreateMenuSchema = MenuFieldsSchema.refine(
  (data) => !['drink', 'dessert'].includes(data.category) || data.spicyLevel === 0,
  { message: 'เครื่องดื่มหรือของหวานต้องมีระดับเผ็ดเป็น 0', path: ['spicyLevel'] },
);

export const UpdateMenuSchema = MenuFieldsSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) => !['drink', 'dessert'].includes(data.category ?? '') || data.spicyLevel === undefined || data.spicyLevel === 0,
    { message: 'เครื่องดื่มหรือของหวานต้องมีระดับเผ็ดเป็น 0', path: ['spicyLevel'] },
  );

export const QueryMenusSchema = z.object({
  shop: z.string().trim().optional(),
  maxPrice: z.preprocess(
    (value) => (value === '' ? undefined : value),
    z.coerce.number().int().min(0).optional(),
  ),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});
export const SearchMenusSchema = z.object({
  q: z.string({ error: 'ต้องระบุคำค้น q ใน Query String' }).trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;
