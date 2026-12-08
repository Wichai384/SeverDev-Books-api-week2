import { Module } from '@nestjs/common';
import { LendService } from './lend.service.js';
import { LendController } from './lend.controller.js';

@Module({
  controllers: [LendController],
  providers: [LendService],
})
export class LendModule {}
