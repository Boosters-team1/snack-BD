import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CartService {
  constructor(private readonly prisma: PrismaService) {}

  async getMyCart(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { companyId: true },
    });
    if (!user) {
      throw new NotFoundException('사용자를 찾을 수 없습니다.');
    }

    const cart = await this.prisma.cartItem.findMany({
      where: {
        userId,
        deletedAt: null,
        product: { companyId: user.companyId, deletedAt: null },
      },
      include: { product: true },
      /** 담은 순서 유지 — 수량 변경 시 updatedAt 변경으로 목록이 움직이지 않도록 */
      orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    });
    return { cart };
  }

  async addToCart(userId: string, productId: number, quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new BadRequestException('수량은 1 이상이어야 합니다.');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { companyId: true },
    });
    if (!user) {
      throw new NotFoundException('사용자를 찾을 수 없습니다.');
    }

    const product = await this.prisma.product.findFirst({
      where: { id: productId, deletedAt: null, companyId: user.companyId },
    });
    if (!product) {
      throw new NotFoundException('상품을 찾을 수 없습니다.');
    }

    const existing = await this.prisma.cartItem.findFirst({
      where: { userId, productId },
    });

    if (existing) {
      if (existing.deletedAt) {
        return this.prisma.cartItem.update({
          where: { id: existing.id },
          data: {
            quantity,
            deletedAt: null,
          },
        });
      }
      return this.prisma.cartItem.update({
        where: { id: existing.id },
        data: {
          quantity: { increment: quantity },
        },
      });
    }

    return this.prisma.cartItem.create({
      data: {
        userId,
        productId,
        quantity,
      },
    });
  }

  async updateItemQuantity(userId: string, itemId: number, quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new BadRequestException('수량은 1 이상이어야 합니다.');
    }
    const r = await this.prisma.cartItem.updateMany({
      where: { id: itemId, userId, deletedAt: null },
      data: { quantity },
    });
    if (r.count === 0) {
      throw new NotFoundException('장바구니 항목을 찾을 수 없습니다.');
    }
  }

  async deleteCartItems(userId: string, itemIds: number[]) {
    if (itemIds.length === 0) return;
    await this.prisma.cartItem.updateMany({
      where: { id: { in: itemIds }, userId, deletedAt: null },
      data: { deletedAt: new Date() },
    });
  }

  async deleteCartItem(userId: string, itemId: number) {
    const r = await this.prisma.cartItem.updateMany({
      where: { id: itemId, userId, deletedAt: null },
      data: { deletedAt: new Date() },
    });
    if (r.count === 0) {
      throw new NotFoundException('장바구니 항목을 찾을 수 없습니다.');
    }
  }
}
