import { Controller, Get, Patch, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { JwtUser } from '../../common/types/jwt-user.type';

type JwtUser = Omit<User, 'passwordHash'>;

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // GET /api/users/me
  @Get('me')
  getProfile(@CurrentUser() user: JwtUser) {
    return this.usersService.getProfile(user);
  }

  // PATCH /api/users/me/password
  @Patch('me/password')
  updatePassword(@CurrentUser() user: JwtUser, @Body() dto: UpdatePasswordDto) {
    return this.usersService.updatePassword(user, dto);
  }
}
