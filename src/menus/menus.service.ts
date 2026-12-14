import { Injectable, NotFoundException } from '@nestjs/common';
import { Menu, menus } from './data/menus.data.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';

@Injectable()
export class MenusService {
  private items: Menu[] = [...menus];
  private nextId = 11;

  findAll(
    shop: string | undefined,
    maxPrice: number | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter(
      (item) =>
        (!shop || item.shop.toLowerCase() === shop.toLowerCase()) &&
        (maxPrice === undefined || item.price <= maxPrice),
    );
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  search(keyword: string): Menu[] {
    const query = keyword.toLowerCase();
    return this.items.filter((item) =>
      `${item.name} ${item.shop}`.toLowerCase().includes(query),
    );
  }

  findOne(id: number): Menu {
    const item = this.items.find((menu) => menu.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    }
    return item;
  }

  create(input: CreateMenuDto): Menu {
    const item: Menu = { ...input, id: this.nextId++ };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<CreateMenuDto>): Menu {
    const item = this.findOne(id);
    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
