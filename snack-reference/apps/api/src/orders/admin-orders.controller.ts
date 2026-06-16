import {
  BadRequestException,
  Body,
  Controller,
  ForbiddenException,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { Role } from '@prisma/client';
import { JwtCookieGuard } from '../auth/jwt-cookie.guard';
import { AdminOrderDetailQueryDto } from './dto/admin-order-detail-query.dto';
import { AdminOrderListQueryDto } from './dto/admin-order-list-query.dto';
import { UpdateAdminOrderDto } from './dto/update-admin-order.dto';
import { AdminOrdersService } from './admin-orders.service';
import { OrdersService } from './orders.service';

@Controller('admin/orders')
@UseGuards(JwtCookieGuard)
export class AdminOrdersController {
  constructor(
    private readonly orders: OrdersService,
    private readonly adminOrders: AdminOrdersService,
  ) {}

  private async adminUser(req: Request) {
    const tokenUser = req.user;
    if (!tokenUser?.id) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    const user = await this.orders.resolveUser(tokenUser.id);
    if (user.role !== Role.ADMIN && user.role !== Role.SUPER_ADMIN) {
      throw new ForbiddenException('권한이 없습니다.');
    }
    return user;
  }

  @Get()
  async list(@Req() req: Request, @Query() query: AdminOrderListQueryDto) {
    const user = await this.adminUser(req);
    const { page, limit, orderBy, dateFilter } = this.adminOrders.parseAdminListQuery(query);
    return this.adminOrders.listForAdmin(
      user.companyId,
      page,
      limit,
      orderBy,
      query.status,
      dateFilter,
    );
  }

  @Get(':orderId')
  async getOne(
    @Req() req: Request,
    @Param('orderId') orderId: string,
    @Query() query: AdminOrderDetailQueryDto,
  ) {
    const user = await this.adminUser(req);
    if (query.status) {
      return this.adminOrders.getOrderDetailForAdmin(orderId, user.companyId, query.status);
    }
    return this.adminOrders.getOrderForPaymentSuccess(orderId, user.companyId);
  }

  @Patch(':orderId')
  async updateStatus(
    @Req() req: Request,
    @Param('orderId') orderId: string,
    @Body() body: UpdateAdminOrderDto,
  ) {
    const user = await this.adminUser(req);
    const adminMessage = body.adminMessage;

    if (body.status !== 'APPROVED' && body.status !== 'REJECTED') {
      if (adminMessage !== undefined) {
        return this.adminOrders.savePendingAdminMessage({
          orderId,
          companyId: user.companyId,
          adminMessage,
        });
      }
      throw new BadRequestException('status는 APPROVED 또는 REJECTED여야 합니다.');
    }

    return this.adminOrders.updateOrderByAdmin({
      orderId,
      companyId: user.companyId,
      approverName: user.name,
      status: body.status,
      adminMessage,
    });
  }

  @Post(':orderId/cancel')
  @HttpCode(200)
  async cancelUnpaid(@Req() req: Request, @Param('orderId') orderId: string) {
    const user = await this.adminUser(req);
    const order = await this.adminOrders.cancelUnpaidApprovedOrder(orderId, user.companyId);
    return { message: '주문이 취소되었습니다.', order };
  }
}
