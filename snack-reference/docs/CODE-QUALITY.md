# Code quality & lint

API/Web 변경 후 **커밋·배포 전** 아래를 실행합니다. (`AGENTS.md` Verification과 동일)

```bash
pnpm typecheck
pnpm lint
```

앱만 손댔을 때:

```bash
pnpm --filter @snack/api run typecheck
pnpm --filter @snack/api run lint
pnpm --filter @snack/api run build
```

## ESLint (API)

설정: `packages/eslint-config` → `@snack/eslint-config` (flat config, `unicorn` 규칙 포함).

자주 걸리는 규칙 (동작은 같고 스타일만 다름):

| Rule | 권장 패턴 | 피할 패턴 |
|------|-----------|-----------|
| `unicorn/prefer-string-replace-all` | `.replaceAll(/pattern/g, '')` | `.replace(/pattern/g, '')` (전역 치환) |
| `unicorn/no-useless-undefined` | `() => { return; }` 등 | `() => undefined` (의미 없는 explicit undefined) |
| `@typescript-eslint/no-empty-function` | 본문에 `return;` 또는 설명 주석 | 빈 `() => {}` (unicorn 규칙과 겹치면 둘 다 만족하는 패턴 사용) |

자동 수정 시도:

```bash
pnpm --filter @snack/api run lint -- --fix
```

## Agent / Cursor

- `apps/api` 수정 후: **`pnpm --filter @snack/api run lint` 필수**
- `.cursor/rules/api-nest.mdc`, 루트 `AGENTS.md` Verification 참고
