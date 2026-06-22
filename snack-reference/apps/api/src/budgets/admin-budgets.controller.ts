import { Controller, Get, Param, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtCookieGuard } from '../auth/jwt-cookie.guard';
import { BudgetsService } from './budgets.service';

@Controller('admin/:companyId/budgets')
@UseGuards(JwtCookieGuard)
export class AdminBudgetsController {
  constructor(private readonly budgets: BudgetsService) {}

  @Get()
  getMonthlyBudget(@Req() req: Request, @Param('companyId') companyId: string) {
    return this.budgets.getMonthlyBudget(req, companyId);
  }
}
