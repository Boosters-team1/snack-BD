# snack-BD
B2B 간식 주문 서비스 '스낵'의 백엔트 레포지토리입니다.


기업 담당자를 위한 간식 카탈로그 + 자체 결제 플랫폼

## 📌 빠른 링크

- 🎨 [Figma 디자인](https://figma.com/...)
- 📊 [데이터베이스 ERD](./schema/erd.png)
- 📋 [API 명세서](./api/api-spec.md)
- 🔄 [주요 흐름도](./flows/)
- 📅 [회의록](./meetings/)
- 차후 변경

## 🛠 기술 스택

- **백엔드**: NestJS + Prisma + PostgreSQL
- **프론트**: React (TBD)
- **배포**: Railway (TBD)

## 👥 팀 구성

| 이름 | 역할 | 담당 모듈 |
|------|------|-----------|
| 박도담 | 풀스택 | auth |
| 김서린 | 풀스택 | products, categories |
| 오동철 | 풀스택 | users |

## 📦 레포 구조

- [snack-backend](https://github.com/Boosters-team1/snack-BD)
- [snack-frontend](https://github.com/Boosters-team1/snack-FD)

```
snack-backend/
├── prisma/
│   └── schema.prisma                # DB 스키마 (3개 모델: User, Category, Product)
│
├── scripts/
│   └── seed.ts                      # 카테고리 시드 데이터
│
├── public/
│   └── uploads/                     # 업로드된 상품 이미지 (gitignore 대상)
│       └── .gitkeep
│
├── docs/                            # ERD, API 명세서 등 프로젝트 문서
│
├── src/
│   ├── main.ts                      # 앱 진입점
│   ├── app.module.ts                # 루트 모듈
│   │
│   ├── config/                      # 환경 설정
│   │
│   ├── prisma/                      # Prisma 서비스 공급
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts
│   │
│   ├── common/                      # 공통 영역 (TypeScript 코드만)
│   │   ├── constants/               # 매직 넘버, 상수
│   │   ├── decorators/              # @CurrentUser() 등
│   │   ├── exceptions/              # 커스텀 예외
│   │   ├── filters/                 # 글로벌 에러 핸들러
│   │   └── guards/                  # JwtAuthGuard 등
│   │
│   └── modules/                     # 도메인별 모듈
│       ├── auth/                    # 회원가입, 로그인, JWT
│       ├── users/                   # 프로필 조회/수정
│       ├── categories/              # 카테고리 트리 조회
│       └── products/                # 상품 CRUD (핵심)
│
├── test/                            # E2E 테스트
├── .env                             # 환경변수 (절대 커밋 금지)
├── .env.example
├── .gitignore
├── nest-cli.json
├── package.json
├── tsconfig.json
└── README.md
```
