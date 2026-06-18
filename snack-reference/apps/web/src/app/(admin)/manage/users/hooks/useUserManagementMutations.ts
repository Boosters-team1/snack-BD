'use client';

import { useCallback, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CompanyMemberRole } from '@/lib/api/companyUser.api';
import { sendInviteApi } from '@/lib/api/invite.api';
import { deleteUserById, updateUserRole } from '@/lib/api/superAdmin.api';

export function useUserManagementMutations() {
  const queryClient = useQueryClient();
  const [toastOpen, setToastOpen] = useState(false);
  const [toastText, setToastText] = useState('');
  const [toastVariant, setToastVariant] = useState<'error' | 'success'>('success');

  const showToast = useCallback((text: string, variant: 'error' | 'success' = 'success') => {
    setToastText(text);
    setToastVariant(variant);
    setToastOpen(true);
    setTimeout(() => {
      setToastOpen(false);
    }, 2800);
  }, []);

  const deleteMut = useMutation({
    mutationFn: (id: string) => deleteUserById(id),
    onSuccess: (data) => {
      showToast(data.message);
      void queryClient.invalidateQueries({ queryKey: ['companyUsers'] });
    },
    onError: (e: Error) => {
      showToast(e.message || '삭제에 실패했습니다.', 'error');
    },
  });

  const roleMut = useMutation({
    mutationFn: ({ id, role }: { id: string; role: CompanyMemberRole }) => updateUserRole(id, role),
    onSuccess: (data) => {
      showToast(data.message);
      void queryClient.invalidateQueries({ queryKey: ['companyUsers'] });
    },
    onError: (e: Error) => {
      showToast(e.message || '권한 변경에 실패했습니다.', 'error');
    },
  });

  const inviteMut = useMutation({
    mutationFn: (body: { name: string; email: string; role: CompanyMemberRole }) =>
      sendInviteApi({
        email: body.email,
        name: body.name,
        role: body.role,
        expiresInDays: 7,
      }),
    onSuccess: (res) => {
      if (res.emailSent) {
        showToast('초대 이메일이 성공적으로 발송되었습니다.');
      } else if (res.emailError) {
        showToast(`초대는 저장되었으나 메일 발송에 실패했습니다: ${res.emailError}`, 'error');
      } else {
        showToast('초대 링크가 생성되었습니다. (이메일 발송은 설정되지 않았을 수 있습니다.)');
      }
      void queryClient.invalidateQueries({ queryKey: ['companyUsers'] });
    },
    onError: (e: Error) => {
      showToast(e.message || '초대에 실패했습니다.', 'error');
    },
  });

  return {
    toastOpen,
    toastText,
    toastVariant,
    deleteMut,
    roleMut,
    inviteMut,
  };
}
