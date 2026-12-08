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
import type { MenuCategory } from './data/menus.data.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { MenusService } from './menus.service.js';

const MAX_LIMIT = 50;
const MENU_CATEGORIES: MenuCategory[] = ['rice', 'noodle', 'drink', 'dessert'];
const MENU_FIELDS = ['name', 'shop', 'category', 'price', 'spicyLevel'];

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const maxPriceNumber =
      maxPrice === undefined
        ? undefined
        : this.parseInteger(maxPrice, 'maxPrice', 0);
    return this.menusService.findAll(
      shop,
      maxPriceNumber,
      this.parseInteger(page, 'page', 1),
      this.parseInteger(limit, 'limit', 1, MAX_LIMIT),
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.menusService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(@Body() body: unknown) {
    return this.menusService.create(
      this.validateBody(body, false) as CreateMenuDto,
    );
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return this.menusService.update(id, this.validateBody(body, true));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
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

  private validateBody(body: unknown, partial: true): Partial<CreateMenuDto>;
  private validateBody(body: unknown, partial: false): CreateMenuDto;
  private validateBody(body: unknown, partial: boolean) {
    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
      throw new BadRequestException('ข้อมูลต้องเป็น JSON object');
    }
    const input = body as Record<string, unknown>;
    const keys = Object.keys(input);
    if (
      keys.some((key) => !MENU_FIELDS.includes(key)) ||
      (partial && keys.length === 0)
    ) {
      throw new BadRequestException('ข้อมูลที่ส่งมาไม่ถูกต้อง');
    }
    if (!partial && MENU_FIELDS.some((field) => !(field in input))) {
      throw new BadRequestException('กรุณาระบุข้อมูลเมนูให้ครบ');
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
      'shop' in input &&
      (typeof input.shop !== 'string' ||
        input.shop.length < 1 ||
        input.shop.length > 60)
    ) {
      throw new BadRequestException('shop ต้องมีความยาว 1 ถึง 60 ตัวอักษร');
    }
    if (
      'category' in input &&
      !MENU_CATEGORIES.includes(input.category as MenuCategory)
    ) {
      throw new BadRequestException(
        'category ต้องเป็น rice, noodle, drink หรือ dessert',
      );
    }
    if (
      'price' in input &&
      (typeof input.price !== 'number' ||
        !Number.isInteger(input.price) ||
        input.price < 10 ||
        input.price > 500)
    ) {
      throw new BadRequestException('price ต้องเป็นจำนวนเต็มระหว่าง 10 ถึง 500');
    }
    if (
      'spicyLevel' in input &&
      (typeof input.spicyLevel !== 'number' ||
        !Number.isInteger(input.spicyLevel) ||
        input.spicyLevel < 0 ||
        input.spicyLevel > 5)
    ) {
      throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็มระหว่าง 0 ถึง 5');
    }
    return input as Partial<CreateMenuDto>;
  }
}
