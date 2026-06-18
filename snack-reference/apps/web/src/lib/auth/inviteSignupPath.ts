/** `/signup/:inviteId` (초대 링크 가입). `/signup/super-admin` 제외 */
export function isInviteSignupPath(path: string): boolean {
  if (!path.startsWith('/signup/')) return false;
  const rest = path.slice('/signup/'.length);
  if (!rest || rest.includes('/')) return false;
  return rest !== 'super-admin';
}
