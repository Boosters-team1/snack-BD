import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { JwtCookieGuard } from '../auth/jwt-cookie.guard';
import { CartService } from './cart.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { DeleteCartItemsDto } from './dto/delete-cart-items.dto';
import { UpdateCartQuantityDto } from './dto/update-cart-quantity.dto';

@Controller('cart')
@UseGuards(JwtCookieGuard)
export class CartController {
  constructor(private readonly cart: CartService) {}

  private userId(req: Request): string {
    const id = req.user?.id;
    if (!id) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    return id;
  }

  @Get()
  list(@Req() req: Request) {
    return this.cart.getMyCart(this.userId(req));
  }

  @Post()
  @HttpCode(201)
  add(@Req() req: Request, @Body() body: AddCartItemDto) {
    return this.cart.addToCart(this.userId(req), body.productId, body.quantity);
  }

  @Patch(':item/quantity')
  @HttpCode(204)
  async updateQuantity(
    @Req() req: Request,
    @Param('item', ParseIntPipe) itemId: number,
    @Body() body: UpdateCartQuantityDto,
  ) {
    await this.cart.updateItemQuantity(this.userId(req), itemId, body.quantity);
  }

  @Delete(':item')
  @HttpCode(204)
  async deleteOne(@Req() req: Request, @Param('item', ParseIntPipe) itemId: number) {
    await this.cart.deleteCartItem(this.userId(req), itemId);
  }

  @Delete()
  @HttpCode(204)
  async deleteBulk(@Req() req: Request, @Body() body: DeleteCartItemsDto) {
    await this.cart.deleteCartItems(this.userId(req), body.itemIds);
  }
}
