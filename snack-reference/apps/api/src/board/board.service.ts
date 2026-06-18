import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { BOARD_CATEGORIES } from './board.constants';
import type { CreateBoardCommentDto } from './dto/create-board-comment.dto';
import type { CreateBoardPostDto } from './dto/create-board-post.dto';

const PREVIEW_MAX = 200;

export interface BoardPostSummaryJson {
  id: number;
  category: string;
  title: string;
  contentPreview: string;
  authorId: string;
  authorName: string;
  commentCount: number;
  likeCount: number;
  likedByMe: boolean;
  canLike: boolean;
  publishedAt: string;
}

export interface BoardCommentJson {
  id: number;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export type BoardPostDetailJson = BoardPostSummaryJson & {
  fullContent: string;
  comments: BoardCommentJson[];
};

export interface BoardLikeToggleJson {
  liked: boolean;
  likeCount: number;
}

export interface BoardDeleteResultJson {
  ok: true;
}

export interface BoardPostListMetaJson {
  totalCount: number;
  currentPage: number;
  itemsPerPage: number;
  totalPages: number;
}

export interface BoardPostListJson {
  items: BoardPostSummaryJson[];
  meta: BoardPostListMetaJson;
}

@Injectable()
export class BoardService {
  constructor(private readonly prisma: PrismaService) {}

  private buildPreview(content: string): string {
    const trimmed = content.trim();
    if (trimmed.length <= PREVIEW_MAX) return trimmed;
    return `${trimmed.slice(0, PREVIEW_MAX)}…`;
  }

  private mapSummary(
    row: {
      id: number;
      category: string;
      title: string;
      contentPreview: string;
      authorId: string;
      likeCount: number;
      publishedAt: Date;
      author: { name: string };
      _count: { comments: number };
      likes: { userId: string }[];
    },
    viewerUserId: string,
  ): BoardPostSummaryJson {
    const likedByMe = row.likes.length > 0;
    const isOwn = row.authorId === viewerUserId;
    return {
      id: row.id,
      category: row.category,
      title: row.title,
      contentPreview: row.contentPreview,
      authorId: row.authorId,
      authorName: row.author.name,
      commentCount: row._count.comments,
      likeCount: row.likeCount,
      likedByMe,
      canLike: !isOwn,
      publishedAt: row.publishedAt.toISOString(),
    };
  }

  async list(
    companyId: number,
    viewerUserId: string,
    options?: {
      page?: number;
      category?: string;
      sort?: 'latest' | 'likes' | 'comments';
      q?: string;
      limit?: number;
    },
  ): Promise<BoardPostListJson> {
    const page = Math.max(options?.page ?? 1, 1);
    const limit = Math.min(Math.max(options?.limit ?? 10, 1), 50);
    const skip = (page - 1) * limit;
    const orderBy: Prisma.BoardPostOrderByWithRelationInput[] =
      options?.sort === 'likes'
        ? [{ likeCount: 'desc' }, { publishedAt: 'desc' }]
        : options?.sort === 'comments'
          ? [{ comments: { _count: 'desc' } }, { publishedAt: 'desc' }]
          : [{ publishedAt: 'desc' }];

    const where: Prisma.BoardPostWhereInput = { companyId };
    if (options?.category?.trim()) {
      where.category = options.category.trim();
    }
    const searchTerm = options?.q?.trim();
    if (searchTerm) {
      where.OR = [
        { title: { contains: searchTerm, mode: 'insensitive' } },
        { contentPreview: { contains: searchTerm, mode: 'insensitive' } },
        { fullContent: { contains: searchTerm, mode: 'insensitive' } },
      ];
    }

    const include = {
      author: { select: { name: true } },
      _count: { select: { comments: true } },
      likes: {
        where: { userId: viewerUserId },
        select: { userId: true },
      },
    } as const;

    const [totalCount, rows] = await Promise.all([
      this.prisma.boardPost.count({ where }),
      this.prisma.boardPost.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        include,
      }),
    ]);

    return {
      items: rows.map((r) => this.mapSummary(r, viewerUserId)),
      meta: {
        totalCount,
        currentPage: page,
        itemsPerPage: limit,
        totalPages: Math.max(1, Math.ceil(totalCount / limit)),
      },
    };
  }

  async getById(
    companyId: number,
    id: number,
    viewerUserId: string,
  ): Promise<BoardPostDetailJson> {
    const row = await this.prisma.boardPost.findFirst({
      where: { id, companyId },
      include: {
        author: { select: { id: true, name: true } },
        _count: { select: { comments: true } },
        likes: {
          where: { userId: viewerUserId },
          select: { userId: true },
        },
        comments: {
          orderBy: { createdAt: 'asc' },
          include: { author: { select: { id: true, name: true } } },
        },
      },
    });
    if (!row) {
      throw new NotFoundException('BOARD_POST_NOT_FOUND');
    }

    const summary = this.mapSummary(
      {
        id: row.id,
        category: row.category,
        title: row.title,
        contentPreview: row.contentPreview,
        authorId: row.author.id,
        likeCount: row.likeCount,
        publishedAt: row.publishedAt,
        author: row.author,
        _count: row._count,
        likes: row.likes,
      },
      viewerUserId,
    );

    return {
      ...summary,
      fullContent: row.fullContent,
      comments: row.comments.map((c) => ({
        id: c.id,
        authorId: c.author.id,
        authorName: c.author.name,
        content: c.content,
        createdAt: c.createdAt.toISOString(),
      })),
    };
  }

  async create(
    companyId: number,
    authorId: string,
    dto: CreateBoardPostDto,
  ): Promise<BoardPostDetailJson> {
    if (!BOARD_CATEGORIES.includes(dto.category as (typeof BOARD_CATEGORIES)[number])) {
      throw new BadRequestException('INVALID_BOARD_CATEGORY');
    }

    const content = dto.content.replaceAll('\r\n', '\n').trim();
    const created = await this.prisma.boardPost.create({
      data: {
        companyId,
        authorId,
        category: dto.category,
        title: dto.title.trim(),
        contentPreview: this.buildPreview(content),
        fullContent: content,
        publishedAt: new Date(),
        likeCount: 0,
      },
    });

    return this.getById(companyId, created.id, authorId);
  }

  async toggleLike(
    companyId: number,
    postId: number,
    userId: string,
  ): Promise<BoardLikeToggleJson> {
    const post = await this.prisma.boardPost.findFirst({
      where: { id: postId, companyId },
      select: { id: true, authorId: true, likeCount: true },
    });
    if (!post) {
      throw new NotFoundException('BOARD_POST_NOT_FOUND');
    }
    if (post.authorId === userId) {
      throw new BadRequestException('CANNOT_LIKE_OWN_POST');
    }

    const existing = await this.prisma.boardPostLike.findUnique({
      where: { postId_userId: { postId, userId } },
    });

    if (existing) {
      const updated = await this.prisma.$transaction(async (tx) => {
        await tx.boardPostLike.delete({ where: { id: existing.id } });
        return tx.boardPost.update({
          where: { id: postId },
          data: { likeCount: { decrement: 1 } },
          select: { likeCount: true },
        });
      });
      return {
        liked: false,
        likeCount: Math.max(0, updated.likeCount),
      };
    }

    const updated = await this.prisma.$transaction(async (tx) => {
      await tx.boardPostLike.create({
        data: { postId, userId },
      });
      return tx.boardPost.update({
        where: { id: postId },
        data: { likeCount: { increment: 1 } },
        select: { likeCount: true },
      });
    });

    return { liked: true, likeCount: updated.likeCount };
  }

  async createComment(
    companyId: number,
    postId: number,
    authorId: string,
    dto: CreateBoardCommentDto,
  ): Promise<BoardCommentJson> {
    const post = await this.prisma.boardPost.findFirst({
      where: { id: postId, companyId },
      select: { id: true },
    });
    if (!post) {
      throw new NotFoundException('BOARD_POST_NOT_FOUND');
    }

    const created = await this.prisma.boardComment.create({
      data: {
        postId,
        authorId,
        content: dto.content.trim(),
      },
      include: { author: { select: { id: true, name: true } } },
    });

    return {
      id: created.id,
      authorId: created.author.id,
      authorName: created.author.name,
      content: created.content,
      createdAt: created.createdAt.toISOString(),
    };
  }

  async deletePost(
    companyId: number,
    postId: number,
    requesterId: string,
  ): Promise<BoardDeleteResultJson> {
    const post = await this.prisma.boardPost.findFirst({
      where: { id: postId, companyId },
      select: { id: true, authorId: true },
    });
    if (!post) {
      throw new NotFoundException('BOARD_POST_NOT_FOUND');
    }
    if (post.authorId !== requesterId) {
      throw new BadRequestException('CANNOT_DELETE_OTHERS_POST');
    }
    await this.prisma.boardPost.delete({ where: { id: postId } });
    return { ok: true };
  }

  async deleteComment(
    companyId: number,
    postId: number,
    commentId: number,
    requesterId: string,
  ): Promise<BoardDeleteResultJson> {
    const comment = await this.prisma.boardComment.findFirst({
      where: {
        id: commentId,
        postId,
        post: { companyId },
      },
      select: { id: true, authorId: true },
    });
    if (!comment) {
      throw new NotFoundException('BOARD_COMMENT_NOT_FOUND');
    }
    if (comment.authorId !== requesterId) {
      throw new BadRequestException('CANNOT_DELETE_OTHERS_COMMENT');
    }
    await this.prisma.boardComment.delete({ where: { id: commentId } });
    return { ok: true };
  }
}
