import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { compare, hash } from 'bcrypt';
import { JsonWebTokenError, TokenExpiredError, sign, verify } from 'jsonwebtoken';
import { Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { getJwtSecret } from './auth.constants';
import { SignUpInviteDto } from './dto/sign-up-invite.dto';
import { SignUpSuperAdminDto } from './dto/sign-up-super-admin.dto';

function getCurrentYearMonthStrings(): { year: string; month: string } {
  const d = new Date();
  return {
    year: String(d.getFullYear()),
    month: String(d.getMonth() + 1).padStart(2, '0'),
  };
}

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: { company: true },
    });
    if (!user) {
      throw new UnauthorizedException('이메일 또는 비밀번호가 일치하지 않습니다.');
    }
    if (user.deletedAt) {
      throw new UnauthorizedException('회원탈퇴된 사용자입니다.');
    }
    const ok = await compare(password, user.password);
    if (!ok) {
      throw new UnauthorizedException('이메일 또는 비밀번호가 일치하지 않습니다.');
    }
    const secret = getJwtSecret();
    const accessToken = sign(
      { userId: user.id, email: user.email, role: user.role, companyId: user.companyId },
      secret,
      { expiresIn: '15m' },
    );
    const refreshToken = sign({ userId: user.id, email: user.email }, secret, { expiresIn: '7d' });
    const hashedRefreshToken = await hash(refreshToken, 10);
    await this.prisma.user.update({
      where: { id: user.id },
      data: { hashedRefreshToken },
    });
    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        company: { id: user.company.id, name: user.company.name },
      },
      accessToken,
      refreshToken,
    };
  }

  async refreshAccessToken(refreshToken: string) {
    const secret = getJwtSecret();
    try {
      const decoded = verify(refreshToken, secret) as { userId: string; email: string };
      const user = await this.prisma.user.findUnique({ where: { id: decoded.userId } });
      if (!user?.hashedRefreshToken) {
        throw new UnauthorizedException('유효하지 않은 리프레시 토큰입니다.');
      }
      const valid = await compare(refreshToken, user.hashedRefreshToken);
      if (!valid) {
        throw new UnauthorizedException('유효하지 않은 리프레시 토큰입니다.');
      }
      const newAccessToken = sign(
        { userId: user.id, email: user.email, role: user.role, companyId: user.companyId },
        secret,
        { expiresIn: '15m' },
      );
      const newRefreshToken = sign({ userId: user.id, email: user.email }, secret, { expiresIn: '7d' });
      const newHashed = await hash(newRefreshToken, 10);
      await this.prisma.user.update({
        where: { id: user.id },
        data: { hashedRefreshToken: newHashed },
      });
      return { newAccessToken, newRefreshToken, user };
    } catch (error) {
      if (error instanceof TokenExpiredError) {
        throw new UnauthorizedException('리프레시 토큰이 만료되었습니다.');
      }
      if (error instanceof JsonWebTokenError) {
        throw new UnauthorizedException('유효하지 않은 리프레시 토큰입니다.');
      }
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException('유효하지 않은 리프레시 토큰입니다.');
    }
  }

  async logout(userId: string | undefined): Promise<void> {
    if (!userId) {
      return;
    }
    await this.prisma.user.update({
      where: { id: userId },
      data: { hashedRefreshToken: null },
    });
  }

  async signUpFromInvite(dto: SignUpInviteDto): Promise<{
    user: { id: string; email: string; name: string; role: Role; company: { id: number; name: string } };
    accessToken: string;
    refreshToken: string;
  }> {
    if (dto.password !== dto.confirmPassword) {
      throw new BadRequestException('비밀번호와 비밀번호 확인이 일치하지 않습니다.');
    }
    const inviteId = dto.inviteId.trim();
    const { password } = dto;
    const invite = await this.prisma.invite.findUnique({
      where: { id: inviteId },
      include: { company: true },
    });
    if (!invite) {
      throw new BadRequestException('유효하지 않은 초대 링크입니다.');
    }
    if (invite.role !== Role.USER && invite.role !== Role.ADMIN) {
      throw new BadRequestException('유효하지 않은 초대입니다.');
    }
    if (invite.isUsed) {
      throw new ConflictException('이미 사용된 초대 링크입니다.');
    }
    if (invite.expiresAt.getTime() <= Date.now()) {
      throw new BadRequestException('만료된 초대 링크입니다.');
    }
    const existingUser = await this.prisma.user.findUnique({ where: { email: invite.email } });
    if (existingUser) {
      throw new ConflictException('이미 가입된 이메일입니다.');
    }
    const hashedPassword = await hash(password, 10);
    const user = await this.prisma.$transaction(async (tx) => {
      const u = await tx.user.create({
        data: {
          email: invite.email,
          name: invite.name,
          password: hashedPassword,
          role: invite.role,
          companyId: invite.companyId,
        },
        include: { company: true },
      });
      await tx.invite.update({
        where: { id: invite.id },
        data: { isUsed: true },
      });
      return u;
    });
    const secret = getJwtSecret();
    const accessToken = sign(
      { userId: user.id, email: user.email, role: user.role, companyId: user.companyId },
      secret,
      { expiresIn: '15m' },
    );
    const refreshToken = sign({ userId: user.id, email: user.email }, secret, { expiresIn: '7d' });
    const hashedRefreshToken = await hash(refreshToken, 10);
    await this.prisma.user.update({
      where: { id: user.id },
      data: { hashedRefreshToken },
    });
    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        company: { id: user.company.id, name: user.company.name },
      },
      accessToken,
      refreshToken,
    };
  }

  async signUpSuperAdmin(dto: SignUpSuperAdminDto): Promise<{
    message: string;
    user: { id: string; email: string; name: string; role: Role };
    company: { id: number; name: string };
    monthlyBudget: { id: number; year: string; month: string };
  }> {
    if (dto.password !== dto.confirmPassword) {
      throw new BadRequestException('비밀번호와 비밀번호 확인이 일치하지 않습니다.');
    }
    const data = {
      email: dto.email.trim(),
      name: dto.name.trim(),
      password: dto.password,
      companyName: dto.companyName.trim(),
      bizNumberDigits: dto.bizNumber,
    };
    const existingUser = await this.prisma.user.findUnique({ where: { email: data.email } });
    if (existingUser) {
      throw new ConflictException('이미 등록된 이메일입니다.');
    }
    const existingCompany = await this.prisma.company.findUnique({
      where: { bizNumber: data.bizNumberDigits },
    });
    if (existingCompany) {
      throw new ConflictException('이미 등록된 사업자 등록 번호입니다.');
    }
    const hashedPassword = await hash(data.password, 10);
    const { year, month } = getCurrentYearMonthStrings();
    const { company, user, monthlyBudget } = await this.prisma.$transaction(async (tx) => {
      const co = await tx.company.create({
        data: { name: data.companyName, bizNumber: data.bizNumberDigits },
      });
      const u = await tx.user.create({
        data: {
          email: data.email,
          name: data.name,
          password: hashedPassword,
          role: Role.SUPER_ADMIN,
          companyId: co.id,
        },
        select: { id: true, email: true, name: true, role: true },
      });
      const mb = await tx.monthlyBudget.create({
        data: {
          companyId: co.id,
          year,
          month,
          currentMonthExpense: 0,
          currentMonthBudget: 0,
          monthlyBudget: 0,
        },
      });
      return { company: co, user: u, monthlyBudget: mb };
    });
    return {
      message: '기업 담당자 회원가입이 완료되었습니다.',
      user,
      company: { id: company.id, name: company.name },
      monthlyBudget: {
        id: monthlyBudget.id,
        year: monthlyBudget.year,
        month: monthlyBudget.month,
      },
    };
  }
}
