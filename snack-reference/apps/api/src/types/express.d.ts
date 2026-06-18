import type { Role } from '@prisma/client';

declare global {
  namespace Express {
    interface Request {
      /** Set by JwtCookieGuard after verifying accessToken cookie */
      user?: { id: string; email: string; role: Role; companyId: number };
    }
  }
}

export type ExpressRequestAugmentation = true;
