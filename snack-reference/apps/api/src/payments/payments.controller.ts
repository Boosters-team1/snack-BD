import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { JwtCookieGuard } from '../auth/jwt-cookie.guard';
import { OrdersService } from '../orders/orders.service';
import { CancelPaymentDto } from './dto/cancel-payment.dto';
import { ConfirmPaymentDto } from './dto/confirm-payment.dto';
import { CreatePaymentGroupDto } from './dto/create-payment-group.dto';
import { PaymentsService } from './payments.service';

@Controller('payments')
@UseGuards(JwtCookieGuard)
export class PaymentsController {
  constructor(
    private readonly payments: PaymentsService,
    private readonly orders: OrdersService,
  ) {}

  private async adminContext(req: Request) {
    const tokenUser = req.user;
    if (!tokenUser?.id) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    const user = await this.orders.resolveUser(tokenUser.id);
    return { user, companyId: user.companyId };
  }

  @Post('groups')
  @HttpCode(200)
  async createPaymentGroup(@Req() req: Request, @Body() body: CreatePaymentGroupDto) {
    const { companyId } = await this.adminContext(req);
    return this.payments.createPaymentGroup(body.orderIds, companyId);
  }

  @Get('groups/:groupId')
  async getPaymentGroup(@Req() req: Request, @Param('groupId') groupId: string) {
    const { companyId } = await this.adminContext(req);
    return this.payments.getPaymentGroup(groupId, companyId);
  }

  @Post('confirm')
  @HttpCode(200)
  async confirm(@Req() req: Request, @Body() body: ConfirmPaymentDto) {
    const { user, companyId } = await this.adminContext(req);
    return this.payments.confirmPayment(
      {
        paymentKey: body.paymentKey,
        orderId: body.orderId,
        amount: body.amount,
        adminMessage: body.adminMessage,
      },
      { id: user.id, role: user.role, name: user.name },
      companyId,
    );
  }

  @Patch('cancel')
  async cancel(@Req() req: Request, @Body() body: CancelPaymentDto) {
    const { user, companyId } = await this.adminContext(req);
    return this.payments.cancelPayment(body.orderId, user, companyId);
  }
}
