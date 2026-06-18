import {
  ConflictException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import type { Request } from 'express';
import { Role } from '@prisma/client';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateInviteDto } from './dto/create-invite.dto';

function resolveInviteFrontendBase(): string {
  const fromEnv =
    process.env.FRONTEND_URL?.replace(/\/$/, '') ?? process.env.SIGNUP_HOST?.replace(/\/$/, '');
  if (fromEnv) return fromEnv;
  if (process.env.NODE_ENV !== 'production') return 'http://localhost:3000';
  throw new InternalServerErrorException(
    'FRONTEND_URL (or SIGNUP_HOST) must be set in production for invite links.',
  );
}

function addDays(d: Date, days: number): Date {
  const out = new Date(d);
  out.setDate(out.getDate() + days);
  return out;
}

@Injectable()
export class InviteService {
  private readonly logger = new Logger(InviteService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly mail: MailService,
  ) {}

  private async getSuperAdminContext(req: Request): Promise<{ id: string; companyId: number }> {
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

  async getInviteInfo(inviteId: string) {
    const invite = await this.prisma.invite.findUnique({ where: { id: inviteId } });
    if (!invite) {
      throw new NotFoundException('초대 링크가 존재하지 않습니다.');
    }
    if (invite.role !== Role.USER && invite.role !== Role.ADMIN) {
      throw new NotFoundException('유효하지 않은 초대 권한입니다.');
    }
    return {
      id: invite.id,
      name: invite.name,
      email: invite.email,
      expiresAt: invite.expiresAt.toISOString(),
      isUsed: invite.isUsed,
      role: invite.role === Role.ADMIN ? 'ADMIN' : 'USER',
    };
  }

  async createInvite(req: Request, dto: CreateInviteDto) {
    const ctx = await this.getSuperAdminContext(req);
    const emailTrim = dto.email.trim();
    const nameTrim = dto.name.trim();
    const { role } = dto;
    const expiresInDays = dto.expiresInDays ?? 7;

    const existingUser = await this.prisma.user.findFirst({
      where: { email: emailTrim, companyId: ctx.companyId, deletedAt: null },
    });
    if (existingUser) {
      throw new ConflictException('이미 등록된 이메일입니다.');
    }

    const company = await this.prisma.company.findUnique({ where: { id: ctx.companyId } });
    if (!company) {
      throw new NotFoundException('회사 정보를 찾을 수 없습니다.');
    }

    const existingInvite = await this.prisma.invite.findFirst({
      where: {
        email: emailTrim,
        isUsed: false,
        expiresAt: { gt: new Date() },
      },
    });
    if (existingInvite) {
      await this.prisma.invite.delete({ where: { id: existingInvite.id } });
    }

    const expiresAt = addDays(new Date(), expiresInDays);
    const prismaRole = role === 'ADMIN' ? Role.ADMIN : Role.USER;
    const newInvite = await this.prisma.invite.create({
      data: {
        email: emailTrim,
        name: nameTrim,
        role: prismaRole,
        companyId: ctx.companyId,
        invitedById: ctx.id,
        expiresAt,
        isUsed: false,
      },
    });

    const inviteLink = `${resolveInviteFrontendBase()}/signup/${newInvite.id}`;

    const roleLabel = prismaRole === Role.ADMIN ? '관리자' : '일반';
    const mailResult = await this.mail.sendInviteEmail({
      to: emailTrim,
      inviteeName: nameTrim,
      companyName: company.name,
      inviteLink,
      roleLabel,
    });
    const emailSent = mailResult.sent;
    const emailError = mailResult.error;
    const emailMessageId = mailResult.messageId;

    const mailProvider = this.mail.resolveProvider();
    this.logger.log(
      `Invite create inviteId=${newInvite.id} to=${emailTrim} mailProvider=${mailProvider} emailSent=${String(emailSent)}` +
        (emailMessageId ? ` messageId=${emailMessageId}` : '') +
        (emailError ? ` emailError=${emailError}` : ''),
    );

    return {
      message: emailSent ? '초대 메일을 발송했습니다.' : '초대 링크가 생성되었습니다.',
      inviteId: newInvite.id,
      inviteLink,
      expiresAt: newInvite.expiresAt.toISOString(),
      emailSent,
      ...(emailError ? { emailError } : {}),
      ...(emailMessageId ? { emailMessageId } : {}),
    };
  }
}
