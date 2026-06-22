import { Controller, Get, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtCookieGuard } from '../auth/jwt-cookie.guard';
import { FaqService } from './faq.service';

@Controller('faq')
@UseGuards(JwtCookieGuard)
export class FaqController {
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
    return this.faqService.listPublished(this.companyId(req));
  }
}
