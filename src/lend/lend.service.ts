import { Injectable, NotFoundException } from '@nestjs/common';
import { Equipment, equipments } from './data/equipments.data.js';
import { CreateEquipmentDto } from './dto/create-equipments.dto.js';

@Injectable()
export class LendService {
  private items: Equipment[] = [...equipments];
  private nextId = 11;

  findAll(
    type: Equipment['type'] | undefined,
    status: Equipment['status'] | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter(
      (item) =>
        (!type || item.type === type) && (!status || item.status === status),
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

  search(keyword: string): Equipment[] {
    const query = keyword.toLowerCase();
    return this.items.filter((item) => item.name.toLowerCase().includes(query));
  }

  findOne(id: number): Equipment {
    const item = this.items.find((equipment) => equipment.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return item;
  }

  create(input: CreateEquipmentDto): Equipment {
    const item: Equipment = { ...input, id: this.nextId++ };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<CreateEquipmentDto>): Equipment {
    const item = this.findOne(id);
    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
