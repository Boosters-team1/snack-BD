import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { JwtCookieGuard } from '../auth/jwt-cookie.guard';
import { BoardListQueryDto } from './dto/board-list-query.dto';
import { CreateBoardCommentDto } from './dto/create-board-comment.dto';
import { CreateBoardPostDto } from './dto/create-board-post.dto';
import { BoardService } from './board.service';

@Controller('board')
@UseGuards(JwtCookieGuard)
export class BoardController {
  constructor(private readonly boardService: BoardService) {}

  private companyId(req: Request): number {
    const companyId = req.user?.companyId;
    if (companyId == null) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    return companyId;
  }

  private userId(req: Request): string {
    const id = req.user?.id;
    if (!id) {
      throw new UnauthorizedException('사용자 인증이 필요합니다.');
    }
    return id;
  }

  @Get('posts')
  listPosts(@Req() req: Request, @Query() query: BoardListQueryDto) {
    const safeSort =
      query.sort === 'likes' || query.sort === 'comments' ? query.sort : 'latest';
    return this.boardService.list(this.companyId(req), this.userId(req), {
      page: query.page,
      category: query.category,
      sort: safeSort,
      q: query.q,
      limit: query.limit,
    });
  }

  @Post('posts')
  @HttpCode(201)
  createPost(@Req() req: Request, @Body() body: CreateBoardPostDto) {
    return this.boardService.create(this.companyId(req), this.userId(req), body);
  }

  @Get('posts/:id')
  getPost(@Req() req: Request, @Param('id', ParseIntPipe) id: number) {
    return this.boardService.getById(this.companyId(req), id, this.userId(req));
  }

  @Post('posts/:id/like')
  @HttpCode(200)
  toggleLike(@Req() req: Request, @Param('id', ParseIntPipe) id: number) {
    return this.boardService.toggleLike(this.companyId(req), id, this.userId(req));
  }

  @Post('posts/:id/comments')
  @HttpCode(201)
  createComment(
    @Req() req: Request,
    @Param('id', ParseIntPipe) id: number,
    @Body() body: CreateBoardCommentDto,
  ) {
    return this.boardService.createComment(
      this.companyId(req),
      id,
      this.userId(req),
      body,
    );
  }

  @Delete('posts/:id')
  @HttpCode(200)
  deletePost(@Req() req: Request, @Param('id', ParseIntPipe) id: number) {
    return this.boardService.deletePost(this.companyId(req), id, this.userId(req));
  }

  @Delete('posts/:postId/comments/:commentId')
  @HttpCode(200)
  deleteComment(
    @Req() req: Request,
    @Param('postId', ParseIntPipe) postId: number,
    @Param('commentId', ParseIntPipe) commentId: number,
  ) {
    return this.boardService.deleteComment(
      this.companyId(req),
      postId,
      commentId,
      this.userId(req),
    );
  }
}
