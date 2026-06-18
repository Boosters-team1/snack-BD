import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { SuperAdminGuard } from '../auth/super-admin.guard';
import { AdminBudgetsController } from './admin-budgets.controller';
import { BudgetsService } from './budgets.service';
import { SuperAdminBudgetsController } from './super-admin-budgets.controller';

@Module({
  imports: [AuthModule],
  controllers: [AdminBudgetsController, SuperAdminBudgetsController],
  providers: [BudgetsService, SuperAdminGuard],
  exports: [BudgetsService],
})
export class BudgetsModule {}
