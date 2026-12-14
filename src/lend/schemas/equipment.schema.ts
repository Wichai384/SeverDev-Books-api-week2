import { z } from 'zod';

export const EquipmentTypeSchema = z.enum([
  'camera', 'laptop', 'sensor', 'projector',
]);
export const EquipmentStatusSchema = z.enum([
  'available', 'borrowed', 'repair',
]);

const EquipmentFieldsSchema = z.object({
  name: z.string().trim().min(1).max(120),
  type: EquipmentTypeSchema,
  status: EquipmentStatusSchema,
  pricePerDay: z.number().int().min(0).max(5000),
  year: z.number().int().min(2550).max(2569),
});

export const CreateEquipmentSchema = EquipmentFieldsSchema.refine(
  (data) => data.status !== 'repair' || data.pricePerDay === 0,
  { message: 'อุปกรณ์ที่กำลังซ่อมต้องมีราคาเช่าเป็น 0', path: ['pricePerDay'] },
);

export const UpdateEquipmentSchema = EquipmentFieldsSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) => data.status !== 'repair' || data.pricePerDay === undefined || data.pricePerDay === 0,
    { message: 'อุปกรณ์ที่กำลังซ่อมต้องมีราคาเช่าเป็น 0', path: ['pricePerDay'] },
  );

export const QueryEquipmentsSchema = z.object({
  type: EquipmentTypeSchema.optional(),
  status: EquipmentStatusSchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});
export const SearchEquipmentsSchema = z.object({
  q: z.string({ error: 'ต้องระบุคำค้น q ใน Query String' }).trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsDto = z.infer<typeof SearchEquipmentsSchema>;
