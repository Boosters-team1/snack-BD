export const BOARD_CATEGORIES = ['질문', 'Tip 공유', '후기', '간식 추천', '자유'] as const;

export type BoardCategory = (typeof BOARD_CATEGORIES)[number];

export const BOARD_CATEGORY_ALL = '전체';
