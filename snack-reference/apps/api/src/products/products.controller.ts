import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UnauthorizedException,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Request } from 'express';
import { memoryStorage } from 'multer';
import { JwtCookieGuard } from '../auth/jwt-cookie.guard';
import { MyProductListQueryDto } from './dto/my-product-list-query.dto';
import { ProductFormBodyDto } from './dto/product-form-body.dto';
import { ProductListQueryDto } from './dto/product-list-query.dto';
import { ProductsService } from './products.service';
import { uploadValidatedProductImage } from './s3.util';

@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get('category')
  @UseGuards(JwtCookieGuard)
  categoryTree(@Req() req: Request) {
    const userId = req.user?.id;
    if (!userId) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    return this.products.getCategoryTreeForUser(userId);
  }

  @Get()
  @UseGuards(JwtCookieGuard)
  list(@Req() req: Request, @Query() query: ProductListQueryDto) {
    const userId = req.user?.id;
    if (!userId) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    const parsed = this.products.parseListQuery(query);
    return this.products.getProductList({ ...parsed, userId });
  }

  /** 내가 등록한 상품 목록 (페이지네이션) */
  @Get('mine')
  @UseGuards(JwtCookieGuard)
  listMine(@Req() req: Request, @Query() query: MyProductListQueryDto) {
    const userId = req.user?.id;
    if (!userId) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    const { page, limit, orderBy } = this.products.parseMyProductsQuery(query);
    return this.products.getMyProductList({
      creatorId: userId,
      page,
      limit,
      orderBy,
      userId,
    });
  }

  @Post()
  @UseGuards(JwtCookieGuard)
  @UseInterceptors(
    FileInterceptor('image', {
      storage: memoryStorage(),
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  async create(
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body() body: ProductFormBodyDto,
  ) {
    const userId = req.user?.id;
    if (!userId) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    if (!file || file.buffer.length === 0) {
      throw new BadRequestException('이미지를 업로드해주세요.');
    }
    const imageUrl = await uploadValidatedProductImage(file);

    return this.products.createProduct({
      userId,
      name: body.name,
      price: body.price,
      linkUrl: body.linkUrl,
      categoryId: body.categoryId,
      imageUrl,
    });
  }

  @Get(':id')
  @UseGuards(JwtCookieGuard)
  getOne(@Req() req: Request, @Param('id', ParseIntPipe) id: number) {
    const userId = req.user?.id;
    if (!userId) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    return this.products.getProductById(id, userId);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(JwtCookieGuard)
  async remove(@Req() req: Request, @Param('id', ParseIntPipe) id: number): Promise<void> {
    const userId = req.user?.id;
    const role = req.user?.role;
    if (!userId || role === undefined) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    await this.products.deleteProduct(id, userId, role);
  }

  @Patch(':id')
  @UseGuards(JwtCookieGuard)
  @UseInterceptors(
    FileInterceptor('image', {
      storage: memoryStorage(),
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  async update(
    @Req() req: Request,
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body() body: ProductFormBodyDto,
  ) {
    const userId = req.user?.id;
    const role = req.user?.role;
    if (!userId || role === undefined) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }

    let newImageUrl: string | undefined;
    if (file !== undefined && file.buffer.length > 0) {
      newImageUrl = await uploadValidatedProductImage(file);
    }

    return this.products.updateProduct(id, userId, role, {
      name: body.name,
      price: body.price,
      linkUrl: body.linkUrl,
      categoryId: body.categoryId,
      imageUrl: newImageUrl,
    });
  }
}
