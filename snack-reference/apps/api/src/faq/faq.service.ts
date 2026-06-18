import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateFaqDto } from './dto/create-faq.dto';
import type { UpdateFaqDto } from './dto/update-faq.dto';

export interface FaqItemJson {
  id: number;
  question: string;
  answer: string;
}

export type FaqAdminItemJson = FaqItemJson & {
  sortOrder: number;
  isPublished: boolean;
};

@Injectable()
export class FaqService {
  constructor(private readonly prisma: PrismaService) {}

  async listPublished(companyId: number): Promise<FaqItemJson[]> {
    const rows = await this.prisma.faqItem.findMany({
      where: { companyId, isPublished: true },
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
    });
    return rows.map((r) => ({
      id: r.id,
      question: r.question,
      answer: r.answer,
    }));
  }

  async listForAdmin(companyId: number): Promise<FaqAdminItemJson[]> {
    const rows = await this.prisma.faqItem.findMany({
      where: { companyId },
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
    });
    return rows.map((r) => ({
      id: r.id,
      sortOrder: r.sortOrder,
      question: r.question,
      answer: r.answer,
      isPublished: r.isPublished,
    }));
  }

  async createForAdmin(companyId: number, dto: CreateFaqDto): Promise<FaqAdminItemJson> {
    const question = dto.question.trim();
    const answer = dto.answer.replaceAll('\r\n', '\n').trim();

    let sortOrder = dto.sortOrder;
    if (sortOrder == null) {
      const max = await this.prisma.faqItem.aggregate({
        where: { companyId },
        _max: { sortOrder: true },
      });
      sortOrder = (max._max.sortOrder ?? 0) + 1;
    }

    const created = await this.prisma.faqItem.create({
      data: {
        companyId,
        sortOrder,
        question,
        answer,
        isPublished: true,
      },
    });

    return {
      id: created.id,
      sortOrder: created.sortOrder,
      question: created.question,
      answer: created.answer,
      isPublished: created.isPublished,
    };
  }

  async updateForAdmin(
    companyId: number,
    id: number,
    dto: UpdateFaqDto,
  ): Promise<FaqAdminItemJson> {
    const existing = await this.prisma.faqItem.findFirst({
      where: { id, companyId },
      select: { id: true },
    });
    if (!existing) {
      throw new NotFoundException('FAQ_NOT_FOUND');
    }

    const question = dto.question.trim();
    const answer = dto.answer.replaceAll('\r\n', '\n').trim();

    const updated = await this.prisma.faqItem.update({
      where: { id },
      data: { question, answer },
    });

    return {
      id: updated.id,
      sortOrder: updated.sortOrder,
      question: updated.question,
      answer: updated.answer,
      isPublished: updated.isPublished,
    };
  }

  async deleteForAdmin(companyId: number, id: number): Promise<void> {
    const row = await this.prisma.faqItem.findFirst({
      where: { id, companyId },
      select: { id: true },
    });
    if (!row) {
      throw new NotFoundException('FAQ_NOT_FOUND');
    }
    await this.prisma.faqItem.delete({ where: { id } });
  }
}
