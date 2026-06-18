import { Injectable, BadRequestException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import type { JwtUser } from '../../common/types/jwt-user.type';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  getProfile(user: JwtUser) {
    return user;
  }

  async updateProfile(user: JwtUser, dto: UpdateProfileDto) {
    const updated = await this.prisma.user.update({
      where: { email: user.email },
      data: { companyName: dto.companyName, name: dto.name },
      select: {
        email: true,
        companyName: true,
        name: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return updated;
  }

  async updatePassword(user: JwtUser, dto: UpdatePasswordDto) {
    if (dto.password !== dto.passwordConfirm) {
      throw new BadRequestException('비밀번호가 일치하지 않습니다.');
    }

    const passwordHash: string = await bcrypt.hash(dto.password, 10);

    await this.prisma.user.update({
      where: { email: user.email },
      data: { passwordHash },
    });

    return { message: '비밀번호가 변경되었습니다.' };
  }
}
