import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import type { BookingRoom } from './data/bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { BookingsService } from './bookings.service.js';

const MAX_LIMIT = 50;
const BOOKING_ROOMS: BookingRoom[] = ['R301', 'R302', 'R401', 'R402'];
const BOOKING_FIELDS = ['room', 'bookedBy', 'date', 'startHour', 'hours'];

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (room !== undefined && !BOOKING_ROOMS.includes(room as BookingRoom)) {
      throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402');
    }
    if (date !== undefined) {
      this.validateDate(date);
    }
    return this.bookingsService.findAll(
      room as BookingRoom | undefined,
      date,
      this.parseInteger(page, 'page', 1),
      this.parseInteger(limit, 'limit', 1, MAX_LIMIT),
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.bookingsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() body: unknown) {
    return this.bookingsService.create(
      this.validateBody(body, false) as CreateBookingDto,
    );
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return this.bookingsService.update(id, this.validateBody(body, true));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }

  private parseInteger(
    value: string,
    field: string,
    min: number,
    max = Number.MAX_SAFE_INTEGER,
  ) {
    const parsed = Number(value);
    if (
      value.trim() === '' ||
      !Number.isInteger(parsed) ||
      parsed < min ||
      parsed > max
    ) {
      throw new BadRequestException(
        `${field} ต้องเป็นจำนวนเต็มระหว่าง ${min} ถึง ${max}`,
      );
    }
    return parsed;
  }

  private validateDate(value: unknown): asserts value is string {
    if (
      typeof value !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
      Number.isNaN(Date.parse(`${value}T00:00:00.000Z`)) ||
      new Date(`${value}T00:00:00.000Z`).toISOString().slice(0, 10) !== value
    ) {
      throw new BadRequestException(
        'date ต้องอยู่ในรูปแบบ YYYY-MM-DD และเป็นวันที่ถูกต้อง',
      );
    }
  }

  private validateBody(body: unknown, partial: true): Partial<CreateBookingDto>;
  private validateBody(body: unknown, partial: false): CreateBookingDto;
  private validateBody(body: unknown, partial: boolean) {
    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
      throw new BadRequestException('ข้อมูลต้องเป็น JSON object');
    }
    const input = body as Record<string, unknown>;
    const keys = Object.keys(input);
    if (
      keys.some((key) => !BOOKING_FIELDS.includes(key)) ||
      (partial && keys.length === 0)
    ) {
      throw new BadRequestException('ข้อมูลที่ส่งมาไม่ถูกต้อง');
    }
    if (!partial && BOOKING_FIELDS.some((field) => !(field in input))) {
      throw new BadRequestException('กรุณาระบุข้อมูลการจองให้ครบ');
    }
    if ('room' in input && !BOOKING_ROOMS.includes(input.room as BookingRoom)) {
      throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402');
    }
    if (
      'bookedBy' in input &&
      (typeof input.bookedBy !== 'string' ||
        input.bookedBy.length < 1 ||
        input.bookedBy.length > 80)
    ) {
      throw new BadRequestException('bookedBy ต้องมีความยาว 1 ถึง 80 ตัวอักษร');
    }
    if ('date' in input) {
      this.validateDate(input.date);
    }
    if (
      'startHour' in input &&
      (typeof input.startHour !== 'number' ||
        !Number.isInteger(input.startHour) ||
        input.startHour < 8 ||
        input.startHour > 18)
    ) {
      throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มระหว่าง 8 ถึง 18');
    }
    if (
      'hours' in input &&
      (typeof input.hours !== 'number' ||
        !Number.isInteger(input.hours) ||
        input.hours < 1 ||
        input.hours > 4)
    ) {
      throw new BadRequestException('hours ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 4');
    }
    return input as Partial<CreateBookingDto>;
  }
}
