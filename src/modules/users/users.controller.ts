import { Controller, Get, Patch, Body, UseGuards } from '@nestjs/common';
import type { User } from '@prisma/client';
import { UsersService } from './users.service.js';
import { UpdatePasswordDto } from './dto/update-password.dto.js';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard.js';
import { CurrentUser } from '../../common/decorators/current-user.decorator.js';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // GET /api/users/me
  @Get('me')
  getProfile(@CurrentUser() user: User) {
    return this.usersService.getProfile(user);
  }

  // PATCH /api/users/me/password
  @Patch('me/password')
  updatePassword(@CurrentUser() user: User, @Body() dto: UpdatePasswordDto) {
    return this.usersService.updatePassword(user, dto);
  }
}
