import { jwtVerify } from 'jose';
import { getJwtSecret } from './jwtSecret';

export interface VerifiedAccessToken {
  role: string;
}

export async function verifyAccessToken(token: string): Promise<VerifiedAccessToken | null> {
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(getJwtSecret()));
    const role = payload.role;
    if (typeof role !== 'string') return null;
    return { role };
  } catch {
    return null;
  }
}
