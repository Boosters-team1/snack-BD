import {
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { JwtCookieGuard } from '../auth/jwt-cookie.guard';
import { FavoriteListQueryDto } from './dto/favorite-list-query.dto';
import { FavoritesService } from './favorites.service';

@Controller('favorites')
@UseGuards(JwtCookieGuard)
export class FavoritesController {
  constructor(private readonly favorites: FavoritesService) {}

  private userId(req: Request): string {
    const id = req.user?.id;
    if (!id) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    return id;
  }

  @Get()
  list(@Req() req: Request, @Query() query: FavoriteListQueryDto) {
    return this.favorites.list(this.userId(req), query.cursor, query.limit ?? 6);
  }

  @Post(':productId')
  @HttpCode(201)
  create(@Req() req: Request, @Param('productId', ParseIntPipe) productId: number) {
    return this.favorites.add(this.userId(req), productId);
  }

  @Delete(':productId')
  @HttpCode(204)
  async remove(@Req() req: Request, @Param('productId', ParseIntPipe) productId: number): Promise<void> {
    await this.favorites.remove(this.userId(req), productId);
  }
}
