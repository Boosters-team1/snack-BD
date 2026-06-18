import type { CompanyMemberRole } from '@/lib/api/companyUser.api';
import clsx from 'clsx';
import * as styles from './roleLabel.css';

interface Props {
  role: CompanyMemberRole;
  variant: 'badge' | 'text';
  className?: string;
}

export default function RoleLabel({ role, variant, className }: Props) {
  const isAdmin = role === 'ADMIN';

  if (variant === 'badge') {
    return (
      <span className={clsx(isAdmin ? styles.roleBadgeAdmin : styles.roleBadgeUser, className)}>
        {isAdmin ? '관리자' : '일반'}
      </span>
    );
  }

  return (
    <span className={clsx(isAdmin ? styles.roleAdmin : styles.roleUser, className)}>
      {isAdmin ? '관리자' : '일반'}
    </span>
  );
}
