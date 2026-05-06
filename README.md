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

snack-backend/
├── prisma/
│   └── schema.prisma
│
├── scripts/
│   └── seed.ts                   ← 곧 작성
│
├── public/
│   └── uploads/                  ← 상품 이미지
│
├── docs/                         
│
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   │
│   ├── config/                   ← 환경 설정
│   │
│   ├── prisma/                   
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts
│   │
│   ├── common/                   
│   │   ├── constants/
│   │   ├── decorators/
│   │   ├── exceptions/
│   │   ├── filters/
│   │   └── guards/
│   │
│   └── modules/                  
│       ├── auth/
│       ├── users/
│       ├── categories/
│       └── products/
│
├── test/
├── .env                          
├── .env.example                  
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
