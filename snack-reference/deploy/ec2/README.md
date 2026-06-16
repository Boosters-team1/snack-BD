# EC2 배포 예시 파일

앱 소스(`apps/api`, `apps/web`)는 수정하지 않습니다.

| 경로 | 용도 |
|------|------|
| `env/*.env.example` | EC2에서 `apps/*/env/.env.production` 으로 복사 |
| `nginx/*.conf.example` | `/etc/nginx/sites-available/snack` |
| `systemd/*.service.example` | `/etc/systemd/system/` |

전체 절차: [docs/DEPLOY-EC2.md](../../docs/DEPLOY-EC2.md)
