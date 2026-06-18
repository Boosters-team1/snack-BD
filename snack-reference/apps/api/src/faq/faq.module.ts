import { Module } from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard';
import { FaqAdminController } from './faq-admin.controller';
import { FaqController } from './faq.controller';
import { FaqService } from './faq.service';

@Module({
  controllers: [FaqController, FaqAdminController],
  providers: [FaqService, AdminGuard],
})
export class FaqModule {}
