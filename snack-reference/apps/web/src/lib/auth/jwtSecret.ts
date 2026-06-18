const DEV_FALLBACK =
  'your_very_strong_and_secret_jwt_key_please_change_this_in_production';

/** Must match `apps/api` JWT_SECRET (middleware verifies accessToken cookies). */
export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (process.env.NODE_ENV === 'production') {
    if (!secret) {
      throw new Error('JWT_SECRET is required in production');
    }
    return secret;
  }
  return secret ?? DEV_FALLBACK;
}
