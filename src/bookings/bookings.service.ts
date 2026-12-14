import { Injectable, NotFoundException } from '@nestjs/common';
import { Booking, bookings } from './data/bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = 11;

  findAll(
    room: Booking['room'] | undefined,
    date: string | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter(
      (item) => (!room || item.room === room) && (!date || item.date === date),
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

  search(keyword: string): Booking[] {
    const query = keyword.toLowerCase();
    return this.items.filter((item) =>
      item.bookedBy.toLowerCase().includes(query),
    );
  }

  findOne(id: number): Booking {
    const item = this.items.find((booking) => booking.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }
    return item;
  }

  create(input: CreateBookingDto): Booking {
    const item: Booking = { ...input, id: this.nextId++ };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<CreateBookingDto>): Booking {
    const item = this.findOne(id);
    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
