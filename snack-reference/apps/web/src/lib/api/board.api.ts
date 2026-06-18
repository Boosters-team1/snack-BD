import type {
  BoardComment,
  BoardLikeToggleResult,
  BoardPostDetail,
  BoardPostListResponse,
  CreateBoardCommentBody,
  CreateBoardPostBody,
} from '@/types/board.types';
import { cookieFetch } from './fetchClient.api';

export interface BoardListParams {
  page: number;
  limit: number;
  category?: string;
  sort?: 'latest' | 'likes' | 'comments';
  q?: string;
}

export interface BoardDeleteResult {
  ok: true;
}

export const getBoardPosts = async (params: BoardListParams): Promise<BoardPostListResponse> => {
  const qs = new URLSearchParams({
    page: String(params.page),
    limit: String(params.limit),
  });
  if (params.category) qs.set('category', params.category);
  if (params.sort && params.sort !== 'latest') qs.set('sort', params.sort);
  if (params.q?.trim()) qs.set('q', params.q.trim());
  return cookieFetch<BoardPostListResponse>(`/board/posts?${qs.toString()}`);
};

export const getBoardPost = async (id: number | string): Promise<BoardPostDetail> => {
  return cookieFetch<BoardPostDetail>(`/board/posts/${String(id)}`);
};

export const createBoardPost = async (body: CreateBoardPostBody): Promise<BoardPostDetail> => {
  return cookieFetch<BoardPostDetail>('/board/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
};

export const toggleBoardPostLike = async (
  postId: number | string,
): Promise<BoardLikeToggleResult> => {
  return cookieFetch<BoardLikeToggleResult>(`/board/posts/${String(postId)}/like`, {
    method: 'POST',
  });
};

export const createBoardComment = async (
  postId: number | string,
  body: CreateBoardCommentBody,
): Promise<BoardComment> => {
  return cookieFetch<BoardComment>(`/board/posts/${String(postId)}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
};

export const deleteBoardPost = async (postId: number | string): Promise<BoardDeleteResult> => {
  return cookieFetch<BoardDeleteResult>(`/board/posts/${String(postId)}`, {
    method: 'DELETE',
  });
};

export const deleteBoardComment = async (
  postId: number | string,
  commentId: number | string,
): Promise<BoardDeleteResult> => {
  return cookieFetch<BoardDeleteResult>(
    `/board/posts/${String(postId)}/comments/${String(commentId)}`,
    {
      method: 'DELETE',
    },
  );
};
