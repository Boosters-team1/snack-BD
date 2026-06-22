'use client';

import { useState } from 'react';
import type { CompanyMember } from '@/lib/api/companyUser.api';
import * as btn from '../../_shared/manageButtons.css';
import * as styles from './memberRow.css';
import MemberRowMenu from './MemberRowMenu';
import RoleLabel from './RoleLabel';

interface Props {
  member?: CompanyMember;
  placeholder?: boolean;
  onDelete?: () => void;
  onChangeRole?: () => void;
}

export default function MemberRow({ member, placeholder = false, onDelete, onChangeRole }: Props) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  if (placeholder || !member) {
    return <div className={styles.memberRowPlaceholder} role="row" aria-hidden />;
  }

  return (
    <div className={styles.memberRow} role="row">
      <div className={styles.cellIdentity}>
        <div className={styles.avatar}>{member.name.charAt(0).toUpperCase()}</div>
        <div className={styles.identityText}>
          <div className={styles.nameRoleRow}>
            <span className={styles.nameCell}>{member.name}</span>
            <RoleLabel role={member.role} variant="badge" className={styles.roleBadgeInline} />
          </div>
          <span className={styles.emailInLead}>{member.email}</span>
        </div>
      </div>

      <div className={styles.cellEmail}>
        <span className={styles.emailCell}>{member.email}</span>
      </div>

      <div className={styles.cellRole}>
        <RoleLabel role={member.role} variant="text" />
      </div>

      <div className={styles.cellActions}>
        <div className={styles.actionsMobile}>
          <MemberRowMenu
            memberId={member.id}
            openMenuId={openMenuId}
            onToggle={(id) => {
              setOpenMenuId((prev) => (prev === id ? null : id));
            }}
            onClose={() => {
              setOpenMenuId(null);
            }}
            onDelete={() => {
              onDelete?.();
            }}
            onChangeRole={() => {
              onChangeRole?.();
            }}
          />
        </div>
        <div className={styles.actionsDesktop}>
          <button type="button" className={btn.btnGray} onClick={onDelete}>
            계정 탈퇴
          </button>
          <button type="button" className={btn.btnOrange} onClick={onChangeRole}>
            권한 변경
          </button>
        </div>
      </div>
    </div>
  );
}
