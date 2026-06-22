import { Module } from '@nestjs/common';
import { ModalsController } from './modals.controller';
import { ModalsService } from './modals.service';
import { StorageService } from './storage.service';

@Module({
  controllers: [ModalsController],
  providers: [ModalsService, StorageService],
})
export class ModalsModule {}
