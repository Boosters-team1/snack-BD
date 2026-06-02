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
import { ModalsService } from './modals.service';
import { CreateProductModalDto } from './dto/modal.dto';
import { multerConfig } from '@config/multer.config';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { CurrentUser } from '@common/decorators/current-user.decorator';
import type { JwtUser } from '@common/types/jwt-user.type';

@Controller('modals')
@UseGuards(JwtAuthGuard)
export class ModalsController {
  constructor(private readonly modalsService: ModalsService) {}

  // POST /api/modals/products
  @Post('products')
  @UseInterceptors(FileInterceptor('image', multerConfig))
  createProduct(
    @CurrentUser() user: JwtUser,
    @Body() dto: CreateProductModalDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.modalsService.createProduct(user, dto, file);
  }

  // DELETE /api/modals/products/:id
  @Delete('products/:id')
  @HttpCode(HttpStatus.OK)
  removeProduct(
    @CurrentUser() user: JwtUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.modalsService.removeProduct(user, id);
  }
}
