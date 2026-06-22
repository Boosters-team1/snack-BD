import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { favoriteProductInclude, mapFavoriteProductRow } from '../products/product.mapper';
import { resolveUserCompanyId } from '../products/product-query.helper';

@Injectable()
export class FavoritesService {
  constructor(private readonly prisma: PrismaService) {}

  async list(userId: string, cursor?: number, limit = 6) {
    const take = Math.min(Math.max(limit, 1), 50);
    const companyId = await resolveUserCompanyId(this.prisma, userId);

    const favoritesPlusOne = await this.prisma.favorite.findMany({
      where: {
        userId,
        product: { deletedAt: null, companyId },
      },
      ...(cursor
        ? {
            skip: 1,
            cursor: { id: cursor },
          }
        : {}),
      take: take + 1,
      orderBy: { createdAt: 'desc' },
      include: {
        product: {
          include: favoriteProductInclude,
        },
      },
    });

    const hasMore = favoritesPlusOne.length > take;
    const favorites = hasMore ? favoritesPlusOne.slice(0, take) : favoritesPlusOne;

    const totalCount = await this.prisma.favorite.count({
      where: {
        userId,
        product: { deletedAt: null, companyId },
      },
    });

    const nextCursor =
      hasMore && favorites.length > 0 ? favorites.at(-1)?.id : undefined;

    return {
      favorites: favorites.map((favorite) => ({
        id: favorite.id,
        product: mapFavoriteProductRow(favorite.product),
      })),
      meta: {
        totalCount,
        itemsPerPage: take,
        totalPages: Math.ceil(totalCount / take) || 1,
        nextCursor,
      },
    };
  }

  async add(userId: string, productId: number) {
    const companyId = await resolveUserCompanyId(this.prisma, userId);
    const product = await this.prisma.product.findFirst({
      where: { id: productId, deletedAt: null, companyId },
      select: { id: true },
    });
    if (!product) {
      throw new NotFoundException('상품을 찾을 수 없습니다.');
    }

    const existing = await this.prisma.favorite.findUnique({
      where: { userId_productId: { userId, productId } },
    });
    if (existing) {
      throw new BadRequestException('이미 찜한 상품입니다.');
    }

    return this.prisma.favorite.create({
      data: { userId, productId },
    });
  }

  async remove(userId: string, productId: number): Promise<void> {
    const existing = await this.prisma.favorite.findUnique({
      where: { userId_productId: { userId, productId } },
    });
    if (!existing) {
      throw new BadRequestException('이미 찜 해제한 상품입니다.');
    }

    await this.prisma.favorite.delete({
      where: { userId_productId: { userId, productId } },
    });
  }
}
