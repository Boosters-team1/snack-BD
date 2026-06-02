import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProductModalDto } from './dto/modal.dto';
import type { JwtUser } from '../../common/types/jwt-user.type';

@Injectable()
export class ModalsService {
  constructor(private readonly prisma: PrismaService) {}

  async createProduct(
    user: JwtUser,
    dto: CreateProductModalDto,
    file?: Express.Multer.File,
  ) {
    const category = await this.prisma.category.findUnique({
      where: { id: dto.categoryId },
    });
    if (!category) throw new NotFoundException('카테고리를 찾을 수 없습니다.');

    const imageUrl: string | null = file
      ? `http://localhost:3001/uploads/${file.filename}`
      : null;

    return this.prisma.product.create({
      data: {
        name: dto.name,
        price: dto.price,
        externalUrl: dto.productLink ?? null,
        imageUrl,
        categoryId: dto.categoryId,
        createdByUserEmail: user.email,
      },
      include: { category: true },
    });
  }

  async removeProduct(user: JwtUser, id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });
    if (!product) throw new NotFoundException('상품을 찾을 수 없습니다.');

    if (product.createdByUserEmail !== user.email) {
      throw new ForbiddenException('본인이 등록한 상품만 삭제할 수 있습니다.');
    }

    if (product.imageUrl) {
      const filename: string = product.imageUrl.split('/uploads/')[1] ?? '';
      const filePath: string = path.join('./public/uploads', filename);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await this.prisma.product.delete({ where: { id } });
    return { message: '상품이 삭제되었습니다.', id };
  }
}
