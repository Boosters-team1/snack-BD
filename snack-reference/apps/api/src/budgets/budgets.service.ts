import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateMonthlyBudgetDto } from './dto/update-monthly-budget.dto';
import { getDateForBudget } from './budgets.util';

@Injectable()
export class BudgetsService {
  constructor(private readonly prisma: PrismaService) {}

  private parseCompanyId(companyIdRaw: string): number {
    const companyId = Number(companyIdRaw);
    if (!Number.isInteger(companyId) || companyId <= 0) {
      throw new BadRequestException('companyId가 올바르지 않습니다.');
    }
    return companyId;
  }

  private async resolveAdminUser(req: Request, companyId: number) {
    const tokenUser = req.user;
    if (!tokenUser?.id) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    const user = await this.prisma.user.findFirst({
      where: { id: tokenUser.id, deletedAt: null },
      select: { id: true, role: true, companyId: true },
    });
    if (!user) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    if (user.role !== Role.ADMIN && user.role !== Role.SUPER_ADMIN) {
      throw new ForbiddenException('권한이 없습니다.');
    }
    if (user.companyId !== companyId) {
      throw new ForbiddenException('권한이 없습니다.');
    }
    return user;
  }

  private async resolveSuperAdminUser(req: Request, companyId: number) {
    const tokenUser = req.user;
    if (!tokenUser?.id) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    const user = await this.prisma.user.findFirst({
      where: { id: tokenUser.id, deletedAt: null, role: Role.SUPER_ADMIN },
      select: { id: true, companyId: true },
    });
    if (!user) {
      throw new ForbiddenException('최고 관리자만 접근할 수 있습니다.');
    }
    if (user.companyId !== companyId) {
      throw new ForbiddenException('권한이 없습니다.');
    }
    return user;
  }

  async getMonthlyBudget(req: Request, companyIdRaw: string) {
    const companyId = this.parseCompanyId(companyIdRaw);
    await this.resolveAdminUser(req, companyId);

    const { year, month, previousYear, previousMonth } = getDateForBudget();

    const currentMonthBudget = await this.prisma.monthlyBudget.findUnique({
      where: { companyId_year_month: { companyId, year, month } },
    });

    const previousMonthBudget = await this.prisma.monthlyBudget.findUnique({
      where: { companyId_year_month: { companyId, year, month: previousMonth } },
    });

    const currentYearTotalExpense = await this.prisma.monthlyBudget.aggregate({
      where: { companyId, year },
      _sum: { currentMonthExpense: true },
    });

    const previousYearTotalExpense = await this.prisma.monthlyBudget.aggregate({
      where: { companyId, year: previousYear },
      _sum: { currentMonthExpense: true },
    });

    const summaryFields = {
      currentYearTotalExpense: currentYearTotalExpense._sum.currentMonthExpense ?? 0,
      previousMonthBudget: previousMonthBudget?.currentMonthBudget ?? 0,
      previousMonthExpense: previousMonthBudget?.currentMonthExpense ?? 0,
      previousYearTotalExpense: previousYearTotalExpense._sum.currentMonthExpense ?? 0,
    };

    if (!currentMonthBudget) {
      return {
        companyId,
        year,
        month,
        currentMonthExpense: 0,
        currentMonthBudget: 0,
        monthlyBudget: 0,
        ...summaryFields,
      };
    }

    return {
      ...currentMonthBudget,
      ...summaryFields,
    };
  }

  async updateMonthlyBudget(req: Request, companyIdRaw: string, body: UpdateMonthlyBudgetDto) {
    const companyId = this.parseCompanyId(companyIdRaw);
    await this.resolveSuperAdminUser(req, companyId);

    const { year, month } = getDateForBudget();

    return this.prisma.$transaction(async (tx) => {
      const existing = await tx.monthlyBudget.findUnique({
        where: { companyId_year_month: { companyId, year, month } },
      });

      if (!existing) {
        await tx.monthlyBudget.create({
          data: {
            companyId,
            year,
            month,
            currentMonthExpense: 0,
            currentMonthBudget: 0,
            monthlyBudget: 0,
          },
        });
      }

      return tx.monthlyBudget.update({
        where: { companyId_year_month: { companyId, year, month } },
        data: {
          currentMonthBudget: body.currentMonthBudget,
          monthlyBudget: body.monthlyBudget,
        },
      });
    });
  }
}
