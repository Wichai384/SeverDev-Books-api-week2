import type { MenuCategory } from '../data/menus.data.js';

export type CreateMenuDto = {
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};
