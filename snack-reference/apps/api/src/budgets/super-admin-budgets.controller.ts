import { Body, Controller, Param, Patch, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtCookieGuard } from '../auth/jwt-cookie.guard';
import { SuperAdminGuard } from '../auth/super-admin.guard';
import { BudgetsService } from './budgets.service';
import { UpdateMonthlyBudgetDto } from './dto/update-monthly-budget.dto';

@Controller('super-admin/:companyId/budgets')
@UseGuards(JwtCookieGuard, SuperAdminGuard)
export class SuperAdminBudgetsController {
  constructor(private readonly budgets: BudgetsService) {}

  @Patch()
  updateMonthlyBudget(
    @Req() req: Request,
    @Param('companyId') companyId: string,
    @Body() body: UpdateMonthlyBudgetDto,
  ) {
    return this.budgets.updateMonthlyBudget(req, companyId, body);
  }
}
