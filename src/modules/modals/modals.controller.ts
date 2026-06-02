import {
  Controller,
  Post,
  Patch,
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
import { ModalsService } from './modals.service';
import { CreateProductModalDto, UpdateProductModalDto } from './dto/modal.dto';
import { multerConfig } from '@config/multer.config';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { CurrentUser } from '@common/decorators/current-user.decorator';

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

  // PATCH /api/modals/products/:id
  @Patch('products/:id')
  @UseInterceptors(FileInterceptor('image', multerConfig))
  updateProduct(
    @CurrentUser() user: User,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductModalDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.modalsService.updateProduct(user, id, dto, file);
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
