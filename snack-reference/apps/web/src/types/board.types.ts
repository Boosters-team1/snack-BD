export interface BoardPostListMeta {
  totalCount: number;
  currentPage: number;
  itemsPerPage: number;
  totalPages: number;
}

export interface BoardPostListResponse {
  items: BoardPostSummary[];
  meta: BoardPostListMeta;
}

export interface BoardPostSummary {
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

export interface BoardComment {
  id: number;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export type BoardPostDetail = BoardPostSummary & {
  fullContent: string;
  comments: BoardComment[];
};

export interface CreateBoardPostBody {
  category: string;
  title: string;
  content: string;
}

export interface BoardLikeToggleResult {
  liked: boolean;
  likeCount: number;
}

export interface CreateBoardCommentBody {
  content: string;
}
