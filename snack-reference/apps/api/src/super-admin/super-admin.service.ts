import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Request } from 'express';
import { Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type { ListCompanyUsersQueryDto } from './dto/list-company-users-query.dto';

@Injectable()
export class SuperAdminService {
  constructor(private readonly prisma: PrismaService) {}

  private async getSuperAdminCompanyId(req: Request): Promise<{ id: string; companyId: number }> {
    const id = req.user?.id;
    if (!id) {
      throw new ForbiddenException('인증이 필요합니다.');
    }
    const user = await this.prisma.user.findFirst({
      where: { id, deletedAt: null, role: Role.SUPER_ADMIN },
      select: { id: true, companyId: true },
    });
    if (!user) {
      throw new ForbiddenException('최고 관리자만 접근할 수 있습니다.');
    }
    return user;
  }

  async listCompanyUsers(req: Request, query: ListCompanyUsersQueryDto) {
    const { companyId } = await this.getSuperAdminCompanyId(req);
    const limit = Math.min(query.limit ?? 50, 100);
    const nameTrim = query.name?.trim();
    const users = await this.prisma.user.findMany({
      where: {
        companyId,
        deletedAt: null,
        role: { not: Role.SUPER_ADMIN },
        ...(nameTrim
          ? {
              name: {
                contains: nameTrim,
                mode: 'insensitive',
              },
            }
          : {}),
      },
      select: { id: true, email: true, name: true, role: true },
      orderBy: { id: 'desc' },
      take: limit,
    });
    return {
      message: nameTrim ? `"${nameTrim}" 검색 결과입니다.` : '회사 유저 목록 조회가 완료되었습니다.',
      users: users.map((u) => ({
        id: u.id,
        email: u.email,
        name: u.name,
        role: u.role === Role.ADMIN ? 'ADMIN' : 'USER',
      })),
      pagination: {
        hasNext: false,
        hasPrev: false,
        nextCursor: null as string | null,
        prevCursor: null as string | null,
      },
    };
  }

  async deleteUser(req: Request, userId: string) {
    const admin = await this.getSuperAdminCompanyId(req);
    if (userId === admin.id) {
      throw new BadRequestException('최고 관리자는 자기 자신을 삭제할 수 없습니다.');
    }
    const target = await this.prisma.user.findFirst({
      where: { id: userId, companyId: admin.companyId, deletedAt: null },
    });
    if (!target) {
      throw new NotFoundException('유저가 존재하지 않습니다.');
    }
    if (target.role === Role.SUPER_ADMIN) {
      throw new BadRequestException('최고 관리자는 삭제할 수 없습니다.');
    }
    await this.prisma.user.update({
      where: { id: userId },
      data: { deletedAt: new Date() },
    });
    return { message: '사용자가 성공적으로 삭제되었습니다.' };
  }

  async updateUserRole(req: Request, userId: string, role: 'ADMIN' | 'USER') {
    const admin = await this.getSuperAdminCompanyId(req);
    if (userId === admin.id) {
      throw new BadRequestException('최고 관리자는 자기 자신의 권한을 변경할 수 없습니다.');
    }
    const target = await this.prisma.user.findFirst({
      where: { id: userId, companyId: admin.companyId, deletedAt: null },
    });
    if (!target) {
      throw new NotFoundException('유저가 존재하지 않습니다.');
    }
    const nextRole = role === 'ADMIN' ? Role.ADMIN : Role.USER;
    const updated = await this.prisma.user.update({
      where: { id: userId },
      data: { role: nextRole },
      select: { role: true },
    });
    return {
      message: '사용자 권한이 성공적으로 변경되었습니다.',
      role: updated.role === Role.ADMIN ? 'ADMIN' : 'USER',
    };
  }
}
