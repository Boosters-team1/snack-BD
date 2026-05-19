import { Injectable, BadRequestException } from '@nestjs/common';
import bcrypt from 'bcrypt';
import type { User } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service.js';
import { UpdatePasswordDto } from './dto/update-password.dto.js';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  getProfile(user: User) {
    const { passwordHash, ...profile } = user;
    void passwordHash;
    return profile;
  }

  async updatePassword(user: User, dto: UpdatePasswordDto) {
    if (dto.password !== dto.passwordConfirm) {
      throw new BadRequestException('비밀번호가 일치하지 않습니다.');
    }

    const passwordHash: string = await bcrypt.hash(dto.password, 10);

    await this.prisma.user.update({
      where: { id: user.id },
      data: { passwordHash },
    });

    return { message: '비밀번호가 변경되었습니다.' };
  }
}
