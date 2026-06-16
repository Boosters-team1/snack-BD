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
import { AdminGuard } from '../auth/admin.guard';
import { JwtCookieGuard } from '../auth/jwt-cookie.guard';
import { CreateFaqDto } from './dto/create-faq.dto';
import { UpdateFaqDto } from './dto/update-faq.dto';
import { FaqService } from './faq.service';

@Controller('admin/faq')
@UseGuards(JwtCookieGuard, AdminGuard)
export class FaqAdminController {
  constructor(private readonly faqService: FaqService) {}

  private companyId(req: Request): number {
    const companyId = req.user?.companyId;
    if (companyId == null) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    return companyId;
  }

  @Get()
  list(@Req() req: Request) {
    return this.faqService.listForAdmin(this.companyId(req));
  }

  @Post()
  @HttpCode(201)
  create(@Req() req: Request, @Body() body: CreateFaqDto) {
    return this.faqService.createForAdmin(this.companyId(req), body);
  }

  @Patch(':id')
  update(
    @Req() req: Request,
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateFaqDto,
  ) {
    return this.faqService.updateForAdmin(this.companyId(req), id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Req() req: Request, @Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.faqService.deleteForAdmin(this.companyId(req), id);
  }
}
