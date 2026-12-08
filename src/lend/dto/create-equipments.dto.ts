import type {
  EquipmentStatus,
  EquipmentType,
} from '../data/equipments.data.js';

export type CreateEquipmentDto = {
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};
