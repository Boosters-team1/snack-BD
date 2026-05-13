import {
  Controller,
  Post,
  Delete,
  Param,
  Body,
  UploadedFile,
  UseInterceptors,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { User } from '@prisma/client';
import { ModalsService } from './modals.service.js';
import { CreateProductModalDto } from './dto/modal.dto.js';
import { multerConfig } from '../../config/multer.config.js';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard.js';
import { CurrentUser } from '../../common/decorators/current-user.decorator.js';

@Controller('modals')
@UseGuards(JwtAuthGuard)
export class ModalsController {
  constructor(private readonly modalsService: ModalsService) {}

  // POST /api/modals/products
  @Post('products')
  @UseInterceptors(FileInterceptor('image', multerConfig))
  createProduct(
    @CurrentUser() user: User,
    @Body() dto: CreateProductModalDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.modalsService.createProduct(user, dto, file);
  }

  // DELETE /api/modals/products/:id
  @Delete('products/:id')
  @HttpCode(HttpStatus.OK)
  removeProduct(
    @CurrentUser() user: User,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.modalsService.removeProduct(user, id);
  }
}
