import type { User } from '@prisma/client';

export type JwtUser = Omit<User, 'passwordHash'>;
