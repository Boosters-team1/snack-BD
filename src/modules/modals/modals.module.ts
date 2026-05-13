import { Module } from '@nestjs/common';
import { ModalsController } from './modals.controller.js';
import { ModalsService } from './modals.service.js';

@Module({
  controllers: [ModalsController],
  providers: [ModalsService],
})
export class ModalsModule {}
