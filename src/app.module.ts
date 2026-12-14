import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BooksModule } from './books/books.module.js';
import { LendModule } from './equipments/lend.module.js';
import { MenusModule } from './menus/menus.module.js';
import { BookingsModule } from './bookings/bookings.module.js';

@Module({
  imports: [BooksModule, LendModule, MenusModule, BookingsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
