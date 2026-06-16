import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { hash } from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async updateOwnPassword(
    userId: string,
    body: { newPassword: string; newPasswordConfirm: string },
  ): Promise<void> {
    const { newPassword, newPasswordConfirm } = body;
    if (newPassword !== newPasswordConfirm) {
      throw new BadRequestException('비밀번호가 일치하지 않습니다.');
    }
    if (newPassword.length < 8) {
      throw new BadRequestException('비밀번호는 최소 8자 이상이어야 합니다.');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user || user.deletedAt) {
      throw new NotFoundException('사용자 정보를 찾을 수 없습니다. 다시 로그인해 주세요.');
    }

    const hashed = await hash(newPassword, 10);
    await this.prisma.user.update({
      where: { id: userId },
      data: { password: hashed },
    });
  }

  async getMe(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { company: true },
    });
    if (!user) {
      throw new NotFoundException('사용자 정보를 찾을 수 없습니다. 다시 로그인해 주세요.');
    }
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      company: { id: user.company.id, name: user.company.name },
    };
  }
}
