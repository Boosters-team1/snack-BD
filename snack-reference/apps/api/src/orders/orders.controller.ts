import {
  Body,
  Controller,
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
import { JwtCookieGuard } from '../auth/jwt-cookie.guard';
import { OrderListQueryDto } from '../common/dto/order-list-query.dto';
import { CancelOrderDto } from './dto/cancel-order.dto';
import { CreateOrderDto } from './dto/create-order.dto';
import type { MyOrdersListResult } from './order.mapper';
import { OrdersService } from './orders.service';

@Controller('orders')
@UseGuards(JwtCookieGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  private async auth(req: Request) {
    const tokenUser = req.user;
    if (!tokenUser?.id) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    return this.ordersService.resolveUser(tokenUser.id);
  }

  @Post()
  @HttpCode(201)
  async create(@Req() req: Request, @Body() body: CreateOrderDto) {
    const user = await this.auth(req);
    const order = await this.ordersService.createOrder({
      userId: user.id,
      companyId: user.companyId,
      role: user.role,
      cartItemIds: body.cartItemIds,
      requestMessage: body.requestMessage,
      adminMessage: body.adminMessage,
    });
    return order;
  }

  @Get()
  async list(@Req() req: Request, @Query() query: OrderListQueryDto): Promise<MyOrdersListResult> {
    const user = await this.auth(req);
    const { page, limit, orderBy } = this.ordersService.parseListQuery(query);
    const result: MyOrdersListResult = await this.ordersService.getMyOrders(
      user.id,
      page,
      limit,
      orderBy,
    );
    return result;
  }

  @Get(':orderId')
  async getOne(@Req() req: Request, @Param('orderId') orderId: string) {
    const user = await this.auth(req);
    return this.ordersService.getMyOrder(orderId, user.id);
  }

  @Patch(':orderId')
  async cancel(@Req() req: Request, @Param('orderId') orderId: string, @Body() body: CancelOrderDto) {
    void body;
    const user = await this.auth(req);
    return this.ordersService.cancelOrder(orderId, user.id);
  }
}
