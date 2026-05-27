import { Injectable, BadRequestException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdatePasswordDto } from './dto/update-password.dto';
import type { JwtUser } from '../../common/types/jwt-user.type';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  // 불필요한 비구조화 제거 — JwtUser 타입이 이미 passwordHash 없음
  getProfile(user: JwtUser) {
    return user;
  }

  async updatePassword(user: JwtUser, dto: UpdatePasswordDto) {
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
