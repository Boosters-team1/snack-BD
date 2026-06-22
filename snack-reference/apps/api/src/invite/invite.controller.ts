import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtCookieGuard } from '../auth/jwt-cookie.guard';
import { SuperAdminGuard } from '../auth/super-admin.guard';
import { CreateInviteDto } from './dto/create-invite.dto';
import { InviteService } from './invite.service';

@Controller('invite')
export class InviteController {
  constructor(private readonly invite: InviteService) {}

  @Get(':inviteId')
  getInfo(@Param('inviteId') inviteId: string) {
    return this.invite.getInviteInfo(inviteId);
  }

  @Post()
  @UseGuards(JwtCookieGuard, SuperAdminGuard)
  create(@Req() req: Request, @Body() body: CreateInviteDto) {
    return this.invite.createInvite(req, body);
  }
}
