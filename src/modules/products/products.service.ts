import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: any) {
    const { categoryId, sort, page = 1, limit = 8 } = query;

    let orderBy: any = { createdAt: 'desc' };
    if (sort === '최신순') orderBy = { createdAt: 'desc' };
    if (sort === '판매순') orderBy = { purchaseCount: 'desc' };
    if (sort === '낮은가격순') orderBy = { price: 'asc' };
    if (sort === '높은가격순') orderBy = { price: 'desc' };

    const where: any = {};
    if (categoryId) where.categoryId = Number(categoryId);

    const products = await this.prisma.product.findMany({
      where,
      orderBy,
      skip: (Number(page) - 1) * Number(limit),
      take: Number(limit),
      include: {
        category: true,
      },
    });

    const total = await this.prisma.product.count({ where });

    return { products, total, page: Number(page) };
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id: Number(id) },
      include: {
        category: true,
      },
    });

    if (!product) {
      throw new Error('상품을 찾을 수 없습니다');
    }

    return product;
  }

  async create(user: any, body: any) {}

  async update(id: string, user: any, body: any) {}

  async remove(id: string, user: any) {}
}
