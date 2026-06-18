import type { PrismaClient } from '@prisma/client';

interface SeedComment {
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
}

interface SeedPost {
  category: string;
  title: string;
  contentPreview: string;
  fullContent: string;
  authorId: string;
  authorName: string;
  publishedAt: string;
  likeCount: number;
  comments: SeedComment[];
}

const SNACK_BOARD_POSTS: SeedPost[] = [
  {
    category: '질문',
    title: '구매 요청 승인 전에 장바구니를 수정해도 되나요?',
    contentPreview:
      '관리자 승인 대기 중인 주문이 있는데, 같은 날 장바구니에 상품을 더 담아도 되는지 궁금합니다. 요청 메시지는 어떻게 적는 게 좋을까요?',
    authorId: 'user-3',
    authorName: '유저심',
    publishedAt: '2026-04-26T09:30:00+09:00',
    likeCount: 18,
    fullContent: `관리자 승인 대기 중인 주문이 있는데, 같은 날 장바구니에 상품을 더 담아도 되는지 궁금합니다.

저희 팀은 보통 한 번에 묶어서 요청하는 편인데, 승인 전에 수량을 바꾸고 싶을 때는 장바구니에서 수정한 뒤 다시 구매 요청을내면 되는지 확인이 필요합니다.

요청 메시지에는 배송 희망일이나 회의 일정을 짧게 적어두면 승인이 빨라진다는 말도 있어서, 예시가 있으면 공유 부탁드립니다.`,
    comments: [
      {
        id: 'c1-1',
        authorId: 'user-2',
        authorName: '관리일',
        content:
          '승인 대기 중이면 장바구니 수정 후 새 요청을 보내는 게 맞다고 안내받았어요. 기존 요청은 관리자 화면에서 취소 처리됩니다.',
        createdAt: '2026-04-26T14:12:00+09:00',
      },
      {
        id: 'c1-2',
        authorId: 'user-3',
        authorName: '유저심',
        content: '요청 메시지에 "금요일 오후 팀 미팅용"처럼 쓰면 좋아요.',
        createdAt: '2026-04-27T09:03:00+09:00',
      },
    ],
  },
  {
    category: 'Tip 공유',
    title: '찜목록으로 팀 간식 재주문 빠르게 하는 방법',
    contentPreview:
      '자주 사는 과자·음료를 찜해 두고 카테고리 필터와 함께 쓰면 재주문이 편해졌습니다. 월 예산 확인도 같은 화면 흐름으로 맞춰 두었어요.',
    authorId: 'user-2',
    authorName: '관리일',
    publishedAt: '2026-04-24T16:45:00+09:00',
    likeCount: 34,
    fullContent: `자주 사는 과자·음료를 찜해 두고 카테고리 필터와 함께 쓰면 재주문이 편해졌습니다.

매주 월요일에 찜목록만 훑어서 장바구니에 담고, 구매 요청 내역에서 지난주와 비교해 빠진 품목만 채웁니다.

관리자님께는 요청 메시지에 "지난주와 동일 구성 + 음료 2박스 추가"처럼 적어 드리면 검토가 수월하다고 하셨어요.`,
    comments: [
      {
        id: 'c2-1',
        authorId: 'user-2',
        authorName: '관리일',
        content: '카테고리 "음료"만 필터 걸고 찜에서 담는 것도 추천합니다.',
        createdAt: '2026-04-24T18:10:00+09:00',
      },
    ],
  },
  {
    category: '후기',
    title: '스낵 도입 3개월 후기 — 구매 요청·결제 흐름',
    contentPreview:
      '엑셀로 받던 간식 구매를 스낵으로 옮긴 뒤 승인·결제 이력이 한곳에 모여서 정산이 쉬워졌습니다. 처음엔 메뉴가 낯설었지만 금방 익숙해졌어요.',
    authorId: 'user-3',
    authorName: '유저심',
    publishedAt: '2026-04-21T21:15:00+09:00',
    likeCount: 52,
    fullContent: `엑셀로 받던 간식 구매를 스낵으로 옮긴 뒤 승인·결제 이력이 한곳에 모여서 정산이 쉬워졌습니다.

USER는 구매 요청만, ADMIN은 승인과 결제 관리까지 역할이 나뉘어 있어서 책임이 명확해졌고, 월 예산 대비 지출도 바로 확인할 수 있었습니다.

아직 게시판·FAQ를 익히는 중이지만, 팀 내 공지용으로 자유게시판을 쓰기 좋을 것 같습니다.`,
    comments: [
      {
        id: 'c3-1',
        authorId: 'user-3',
        authorName: '유저심',
        content: '저희도 비슷해요. 구매 내역 확인 메뉴가 특히 편했습니다.',
        createdAt: '2026-04-22T07:51:00+09:00',
      },
    ],
  },
  {
    category: '간식 추천',
    title: '[추천] 회의용으로 좋았던 개별 포장 간식',
    contentPreview:
      '손이 덜 더러워지는 스틱형·개별 포장 위주로 골라 봤습니다. 상품 링크는 댓글에 정리해 둘게요.',
    authorId: 'user-3',
    authorName: '유저심',
    publishedAt: '2026-04-29T07:55:00+09:00',
    likeCount: 21,
    fullContent: `손이 덜 더러워지는 스틱형·개별 포장 위주로 골라 봤습니다.

회의실에서 나누기 좋은 건 겉포장이 있는 제품이고, 알레르기 표시가 큰 것도 챙기는 게 좋아요.

팀 취향에 맞는 건 댓글로 추가해 주시면 다음 주문 때 참고하겠습니다.`,
    comments: [],
  },
  {
    category: '자유',
    title: '이번 주 금요일 간식 배송 기대 중',
    contentPreview:
      '승인 나온 주문이 금요일 도착 예정이라 기대하고 있습니다. 다들 어떤 메뉴 주문하셨나요?',
    authorId: 'user-2',
    authorName: '관리일',
    publishedAt: '2026-04-30T03:42:00+09:00',
    likeCount: 41,
    fullContent: `승인 나온 주문이 금요일 도착 예정이라 기대하고 있습니다.

이번에는 음료랑 과자 반반으로 담았는데, 다음에는 건강 간식 비중을 늘려 볼까 합니다.

다들 이번 주문 구성 공유해 주시면 참고할게요!`,
    comments: [
      {
        id: 'c5-1',
        authorId: 'user-3',
        authorName: '유저심',
        content: '저는 견과류 위주로 담았어요.',
        createdAt: '2026-04-30T08:03:00+09:00',
      },
    ],
  },
  {
    category: '질문',
    title: 'SUPER_ADMIN만 보이는 관리 메뉴는 무엇인가요?',
    contentPreview:
      '회원·예산·카테고리 관리가 SUPER_ADMIN에게만 보인다고 들었는데, 일반 ADMIN과 차이가 궁금합니다.',
    authorId: 'user-1',
    authorName: '최고일',
    publishedAt: '2026-04-28T14:07:00+09:00',
    likeCount: 11,
    fullContent: `회원·예산·카테고리 관리가 SUPER_ADMIN에게만 보인다고 들었는데, 일반 ADMIN과 차이가 궁금합니다.

ADMIN도 구매 요청 관리·구매 내역 확인은 가능한 것 같은데, 회사 설정 변경은 SUPER_ADMIN 전용인지 FAQ나 공지로 정리되면 좋겠습니다.`,
    comments: [],
  },
];

export const FAQ_SEED_ITEMS = [
  {
    sortOrder: 1,
    question: '간식은 어떻게 주문하나요?',
    answer:
      '상품 목록에서 장바구니에 담은 뒤 구매 요청을 보냅니다. 관리자(ADMIN) 승인 후 결제·배송 절차가 진행됩니다. 진행 상태는 구매 요청 내역에서 확인할 수 있습니다.',
  },
  {
    sortOrder: 2,
    question: '장바구니와 찜목록의 차이는 무엇인가요?',
    answer:
      '장바구니는 이번에 구매 요청할 상품을 담는 곳입니다. 찜목록은 자주 찾는 상품을 저장해 두었다가 나중에 빠르게 장바구니로 옮길 때 사용합니다.',
  },
  {
    sortOrder: 3,
    question: '구매 요청이 반려되면 어떻게 하나요?',
    answer:
      '구매 요청 내역에서 반려 사유(관리자 메시지)를 확인한 뒤, 수량·상품을 수정해 다시 요청하면 됩니다. 예산이 부족한 경우 월 예산 조정이 필요할 수 있습니다.',
  },
  {
    sortOrder: 4,
    question: '결제는 누가 진행하나요?',
    answer:
      '승인된 주문에 대해 ADMIN 이상 권한이 구매 요청 관리·결제 메뉴에서 결제를 진행합니다. 일반 USER는 결제 화면에 직접 접근하지 않습니다.',
  },
  {
    sortOrder: 5,
    question: '자유게시판 글은 누가 볼 수 있나요?',
    answer:
      '같은 회사(테넌트)에 소속된 로그인 사용자만 목록과 상세를 볼 수 있습니다. 회사 간 게시글은 공유되지 않습니다.',
  },
  {
    sortOrder: 6,
    question: '문의는 어디로 하면 되나요?',
    answer:
      'FAQ에서 해결되지 않는 경우 자유게시판에 질문을 남기거나, 사내 담당 관리자(ADMIN/SUPER_ADMIN)에게 연락해 주세요.',
  },
] as const;

export async function seedFaqForCompany(prisma: PrismaClient, companyId: number): Promise<void> {
  await prisma.faqItem.createMany({
    data: FAQ_SEED_ITEMS.map((item) => ({
      companyId,
      sortOrder: item.sortOrder,
      question: item.question,
      answer: item.answer,
      isPublished: true,
    })),
  });
}

export async function seedBoardForCompany(
  prisma: PrismaClient,
  companyId: number,
  usersById: Map<string, { id: string; name: string }>,
): Promise<void> {
  await prisma.boardPostLike.deleteMany({ where: { post: { companyId } } });
  await prisma.boardComment.deleteMany({ where: { post: { companyId } } });
  await prisma.boardPost.deleteMany({ where: { companyId } });

  console.log(`💬 Seeding community board (company ${String(companyId)})...`);
  for (const post of SNACK_BOARD_POSTS) {
    const author = usersById.get(post.authorId);
    if (!author) {
      console.warn(`   Skip board post "${post.title}": author ${post.authorId} not found`);
      continue;
    }

    await prisma.boardPost.create({
      data: {
        companyId,
        category: post.category,
        title: post.title,
        contentPreview: post.contentPreview,
        fullContent: post.fullContent,
        publishedAt: new Date(post.publishedAt),
        likeCount: post.likeCount,
        authorId: author.id,
        comments: {
          create: post.comments
            .map((c) => {
              const commentAuthor = usersById.get(c.authorId);
              if (!commentAuthor) return null;
              return {
                authorId: commentAuthor.id,
                content: c.content,
                createdAt: new Date(c.createdAt),
              };
            })
            .filter((row): row is NonNullable<typeof row> => row != null),
        },
      },
    });
  }
}
