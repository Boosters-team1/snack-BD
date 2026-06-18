'use client';

import Link from 'next/link';
import clsx from 'clsx';
import { useCallback, useMemo, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import PaginationBar from '@/components/ui/PaginationBar';
import * as pageStyles from '@/app/(admin)/manage/_shared/managePage.css';
import { useBoardListPageControls } from '@/hooks/useBoardListPageControls';
import { useSafeListPage } from '@/hooks/usePaginatedListControls';
import { getBoardPosts } from '@/lib/api/board.api';
import {
  BOARD_CATEGORIES,
  BOARD_CATEGORY_ALL,
} from './boardCategories';
import type { BoardListSort } from './boardListSortOptions';
import BoardListSortSelect from './_components/BoardListSortSelect';
import BoardPostCard from './_components/BoardPostCard';
import * as headerStyles from './boardTableHeader.css';
import * as layoutStyles from './BoardListLayout.css';
import * as toolbarStyles from './BoardList.css';
import * as actionStyles from './_components/BoardActions.css';

const BOARD_LIST_STALE_MS = 30_000;

const CATEGORY_CHIPS = [BOARD_CATEGORY_ALL, ...BOARD_CATEGORIES] as const;

export default function BoardList() {
  const [selectedCategory, setSelectedCategory] = useState<string>(BOARD_CATEGORY_ALL);
  const [sort, setSort] = useState<BoardListSort>('latest');
  const [draftSearch, setDraftSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const categoryParam =
    selectedCategory === BOARD_CATEGORY_ALL ? undefined : selectedCategory;

  const { page, setPage, pageSize } = useBoardListPageControls([
    categoryParam,
    sort,
    appliedSearch,
  ]);

  const applySearch = useCallback(() => {
    setAppliedSearch(draftSearch.trim());
  }, [draftSearch]);

  const { data, isPending, isFetching, isError, error } = useQuery({
    queryKey: ['boardPosts', page, pageSize, categoryParam, sort, appliedSearch] as const,
    queryFn: () =>
      getBoardPosts({
        page,
        limit: pageSize,
        category: categoryParam,
        sort,
        q: appliedSearch || undefined,
      }),
    placeholderData: keepPreviousData,
    staleTime: BOARD_LIST_STALE_MS,
  });

  const totalPages = data?.meta.totalPages;
  const paginationTotalPages = totalPages ?? 1;
  const safePage = useSafeListPage(page, totalPages, setPage);
  const items = data?.items ?? [];

  const rowPlaceholderCount = useMemo(
    () => Math.max(0, pageSize - items.length),
    [items.length, pageSize],
  );

  return (
    <div className={layoutStyles.page}>
      <div className={pageStyles.pageHead}>
        <div className={toolbarStyles.pageTitleRow}>
          <h1 className={pageStyles.pageTitle}>자유게시판</h1>
          <Link href="/board/new" className={actionStyles.writeBtn}>
            게시글 작성
          </Link>
        </div>

        <div className={toolbarStyles.chipScroll} role="tablist" aria-label="게시글 분류">
          {CATEGORY_CHIPS.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                className={clsx(toolbarStyles.filterChip, active && toolbarStyles.filterChipActive)}
                onClick={() => {
                  setSelectedCategory(cat);
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className={clsx(pageStyles.toolbarCluster, toolbarStyles.boardToolbar)}>
          <div className={toolbarStyles.boardSearchWrap} role="search">
            <span className={toolbarStyles.boardSearchIcon} aria-hidden>
              🔍
            </span>
            <input
              type="search"
              className={toolbarStyles.boardSearchInput}
              placeholder="제목·내용으로 검색하세요"
              value={draftSearch}
              onChange={(e) => {
                setDraftSearch(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  applySearch();
                }
              }}
              aria-label="게시글 검색"
            />
          </div>
          <button type="button" className={toolbarStyles.searchBtn} onClick={applySearch}>
            검색
          </button>
          <BoardListSortSelect className={toolbarStyles.boardSortSelect} value={sort} onChange={setSort} />
        </div>
      </div>

      <div
        className={clsx(
          layoutStyles.contentGrow,
          layoutStyles.listPanel,
          isFetching && !isPending ? layoutStyles.listPanelFetching : '',
        )}
        aria-busy={isFetching}
      >
        {isPending ? (
          <p className={clsx(pageStyles.mutedBody, pageStyles.loadingTop)}>불러오는 중…</p>
        ) : null}
        {isError ? (
          <p className={layoutStyles.errorText} role="alert">
            {error instanceof Error ? error.message : '게시글을 불러오지 못했습니다.'}
          </p>
        ) : null}

        {!isPending && !isError && items.length === 0 ? (
          <p className={layoutStyles.empty}>검색·분류 조건에 맞는 게시글이 없습니다.</p>
        ) : null}

        {!isPending && !isError && items.length > 0 ? (
          <>
            <div className={headerStyles.boardTableHeader} role="row">
              <div role="columnheader">No</div>
              <div role="columnheader">분류</div>
              <div role="columnheader">제목</div>
              <div role="columnheader">내용</div>
              <div role="columnheader">작성자</div>
              <div role="columnheader">작성일</div>
              <div
                role="columnheader"
                className={headerStyles.boardTableHeaderNote}
              >
                <div className={headerStyles.boardTableHeaderActions}>
                  <span className={headerStyles.actionHeaderSlotHidden} aria-hidden>
                    삭제
                  </span>
                  <span className={headerStyles.actionHeaderSlot}>좋아요</span>
                  <span className={headerStyles.actionHeaderSlot}>댓글</span>
                </div>
              </div>
            </div>

            <div className={layoutStyles.boardListArea}>
              <div className={layoutStyles.postList}>
                {items.map((post) => (
                  <BoardPostCard key={post.id} post={post} />
                ))}
                {Array.from({ length: rowPlaceholderCount }, (_, i) => (
                  <BoardPostCard key={`placeholder-${String(i)}`} placeholder />
                ))}
              </div>
            </div>
          </>
        ) : null}

        <PaginationBar
          className={layoutStyles.listPagination}
          currentPage={safePage}
          totalPages={paginationTotalPages}
          onPageChange={setPage}
          mode="ellipsis"
          stickToBottom
          size="large"
          ariaLabel="게시판 페이지"
        />
      </div>
    </div>
  );
}
