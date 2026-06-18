import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import type { Request } from 'express';
import {
  getPasswordThrottleOptions,
  THROTTLE_NAME_PASSWORD,
} from '../common/throttle/throttle.constants';
import { JwtCookieGuard } from '../auth/jwt-cookie.guard';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Throttle({ [THROTTLE_NAME_PASSWORD]: getPasswordThrottleOptions() })
  @UseGuards(ThrottlerGuard, JwtCookieGuard)
  @Patch(':userId/password')
  @HttpCode(HttpStatus.NO_CONTENT)
  async patchPassword(
    @Req() req: Request,
    @Param('userId') userId: string,
    @Body() body: UpdatePasswordDto,
  ): Promise<void> {
    const id = req.user?.id;
    if (!id) {
      throw new UnauthorizedException('사용자 정보를 찾을 수 없습니다. 다시 로그인해 주세요.');
    }
    if (id !== userId) {
      throw new ForbiddenException('본인 계정만 비밀번호를 변경할 수 있습니다.');
    }
    await this.users.updateOwnPassword(userId, {
      newPassword: body.newPassword,
      newPasswordConfirm: body.newPasswordConfirm,
    });
  }

  @Get('me')
  @UseGuards(JwtCookieGuard)
  async getMe(@Req() req: Request) {
    const id = req.user?.id;
    if (!id) {
      throw new UnauthorizedException('사용자 정보를 찾을 수 없습니다. 다시 로그인해 주세요.');
    }
    const user = await this.users.getMe(id);
    return { user };
  }
}
