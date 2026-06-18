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
import { SuperAdminGuard } from '../auth/super-admin.guard';
import { CategoriesAdminService } from './categories-admin.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Controller('super-admin/categories')
@UseGuards(JwtCookieGuard, SuperAdminGuard)
export class CategoriesAdminController {
  constructor(private readonly categoriesAdmin: CategoriesAdminService) {}

  private userId(req: Request): string {
    const id = req.user?.id;
    if (!id) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    return id;
  }

  @Get()
  list(@Req() req: Request) {
    return this.categoriesAdmin.listCategories(this.userId(req));
  }

  @Post()
  create(@Req() req: Request, @Body() body: CreateCategoryDto) {
    return this.categoriesAdmin.createCategory(this.userId(req), {
      name: body.name,
      parentId: body.parentId ?? null,
    });
  }

  @Patch(':id')
  update(
    @Req() req: Request,
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateCategoryDto,
  ) {
    return this.categoriesAdmin.updateCategory(this.userId(req), id, {
      name: body.name,
    });
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Req() req: Request, @Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.categoriesAdmin.deleteCategory(this.userId(req), id);
  }
}
