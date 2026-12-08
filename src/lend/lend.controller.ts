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
import { LendService } from './lend.service.js';
import type { EquipmentStatus, EquipmentType } from './data/equipments.data.js';
import { CreateEquipmentDto } from './dto/create-equipments.dto.js';

const MAX_LIMIT = 50;
const EQUIPMENT_TYPES: EquipmentType[] = [
  'camera',
  'laptop',
  'sensor',
  'projector',
];
const EQUIPMENT_STATUSES: EquipmentStatus[] = [
  'available',
  'borrowed',
  'repair',
];
const EQUIPMENT_FIELDS = ['name', 'type', 'status', 'pricePerDay', 'year'];

@Controller({ path: 'equipments', version: '1' })
export class LendController {
  constructor(private readonly lendService: LendService) {}

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (
      type !== undefined &&
      !EQUIPMENT_TYPES.includes(type as EquipmentType)
    ) {
      throw new BadRequestException(
        'type ต้องเป็น camera, laptop, sensor หรือ projector',
      );
    }
    if (
      status !== undefined &&
      !EQUIPMENT_STATUSES.includes(status as EquipmentStatus)
    ) {
      throw new BadRequestException(
        'status ต้องเป็น available, borrowed หรือ repair',
      );
    }
    const pageNumber = this.parseInteger(page, 'page', 1);
    const limitNumber = this.parseInteger(limit, 'limit', 1, MAX_LIMIT);
    return this.lendService.findAll(
      type as EquipmentType | undefined,
      status as EquipmentStatus | undefined,
      pageNumber,
      limitNumber,
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.lendService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.lendService.findOne(id);
  }

  @Post()
  create(@Body() body: unknown) {
    return this.lendService.create(
      this.validateBody(body, false) as CreateEquipmentDto,
    );
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return this.lendService.update(id, this.validateBody(body, true));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.lendService.remove(id);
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

  private validateBody(
    body: unknown,
    partial: true,
  ): Partial<CreateEquipmentDto>;
  private validateBody(body: unknown, partial: false): CreateEquipmentDto;
  private validateBody(body: unknown, partial: boolean) {
    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
      throw new BadRequestException('ข้อมูลต้องเป็น JSON object');
    }
    const input = body as Record<string, unknown>;
    const keys = Object.keys(input);
    if (
      keys.some((key) => !EQUIPMENT_FIELDS.includes(key)) ||
      (partial && keys.length === 0)
    ) {
      throw new BadRequestException('ข้อมูลที่ส่งมาไม่ถูกต้อง');
    }

    const requiredFields = partial ? [] : EQUIPMENT_FIELDS;
    if (requiredFields.some((field) => !(field in input))) {
      throw new BadRequestException('กรุณาระบุข้อมูลอุปกรณ์ให้ครบ');
    }
    if (
      'name' in input &&
      (typeof input.name !== 'string' ||
        input.name.length < 1 ||
        input.name.length > 120)
    ) {
      throw new BadRequestException('name ต้องมีความยาว 1 ถึง 120 ตัวอักษร');
    }
    if (
      'type' in input &&
      !EQUIPMENT_TYPES.includes(input.type as EquipmentType)
    ) {
      throw new BadRequestException(
        'type ต้องเป็น camera, laptop, sensor หรือ projector',
      );
    }
    if (
      'status' in input &&
      !EQUIPMENT_STATUSES.includes(input.status as EquipmentStatus)
    ) {
      throw new BadRequestException(
        'status ต้องเป็น available, borrowed หรือ repair',
      );
    }
    if (
      'pricePerDay' in input &&
      (typeof input.pricePerDay !== 'number' ||
        !Number.isInteger(input.pricePerDay) ||
        input.pricePerDay < 0 ||
        input.pricePerDay > 5000)
    ) {
      throw new BadRequestException(
        'pricePerDay ต้องเป็นจำนวนเต็มระหว่าง 0 ถึง 5000',
      );
    }
    if (
      'year' in input &&
      (typeof input.year !== 'number' ||
        !Number.isInteger(input.year) ||
        input.year < 2550 ||
        input.year > 2569)
    ) {
      throw new BadRequestException('year ต้องเป็นจำนวนเต็มระหว่าง 2550 ถึง 2569');
    }
    return input as Partial<CreateEquipmentDto>;
  }
}
