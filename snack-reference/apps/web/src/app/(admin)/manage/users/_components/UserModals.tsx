'use client';

import Toast from '@/components/ui/Toast';
import type { CompanyMember } from '@/lib/api/companyUser.api';
import ChangeRoleModal from '../../_components/ChangeRoleModal';
import DeleteMemberModal from '../../_components/DeleteMemberModal';
import InviteMemberModal from '../../_components/InviteMemberModal';
import { useUserManagementMutations } from '../hooks/useUserManagementMutations';

interface Props {
  inviteOpen: boolean;
  setInviteOpen: (open: boolean) => void;
  roleMember: CompanyMember | null;
  setRoleMember: (member: CompanyMember | null) => void;
  deleteMember: CompanyMember | null;
  setDeleteMember: (member: CompanyMember | null) => void;
}

export default function UserModals({
  inviteOpen,
  setInviteOpen,
  roleMember,
  setRoleMember,
  deleteMember,
  setDeleteMember,
}: Props) {
  const { toastOpen, toastText, toastVariant, deleteMut, roleMut, inviteMut } =
    useUserManagementMutations();

  return (
    <>
      <Toast text={toastText} variant={toastVariant} isVisible={toastOpen} />
      <InviteMemberModal
        open={inviteOpen}
        onClose={() => {
          setInviteOpen(false);
        }}
        isSubmitting={inviteMut.isPending}
        onSubmit={(data) => {
          inviteMut.mutate(data, {
            onSuccess: () => {
              setInviteOpen(false);
            },
          });
        }}
      />
      <ChangeRoleModal
        open={roleMember !== null}
        member={roleMember}
        onClose={() => {
          setRoleMember(null);
        }}
        isSubmitting={roleMut.isPending}
        onSave={(id, role) => {
          roleMut.mutate(
            { id, role },
            {
              onSuccess: () => {
                setRoleMember(null);
              },
            },
          );
        }}
      />
      <DeleteMemberModal
        open={deleteMember !== null}
        member={deleteMember}
        onClose={() => {
          setDeleteMember(null);
        }}
        isSubmitting={deleteMut.isPending}
        onConfirm={() => {
          if (deleteMember) {
            deleteMut.mutate(deleteMember.id, {
              onSuccess: () => {
                setDeleteMember(null);
              },
            });
          }
        }}
      />
    </>
  );
}
