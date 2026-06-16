'use client';

import Image from 'next/image';
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import clsx from 'clsx';
import { useAuth } from '@/providers/AuthProvider';
import AppButton from '@/components/ui/AppButton';
import PaginationBar from '@/components/ui/PaginationBar';
import { fetchAllCompanyUsers, type CompanyMember } from '@/lib/api/companyUser.api';
import { MANAGE_USERS_PAGE_ROWS } from '@/styles/listPage.constants';
import * as pageStyles from '../_shared/managePage.css';
import MemberRow from './_components/MemberRow';
import UserModals from './_components/UserModals';
import * as table from './manageUsers.css';

const PAGE_SIZE = MANAGE_USERS_PAGE_ROWS;

function ManageUsersInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nameParam = searchParams.get('name') ?? '';
  const { user } = useAuth();
  const [draft, setDraft] = useState(nameParam);
  const [page, setPage] = useState(1);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [roleMember, setRoleMember] = useState<CompanyMember | null>(null);
  const [deleteMember, setDeleteMember] = useState<CompanyMember | null>(null);

  const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [prevNameParam, setPrevNameParam] = useState(nameParam);

  if (prevNameParam !== nameParam) {
    setPrevNameParam(nameParam);
    setDraft(nameParam);
    setPage(1);
  }

  useEffect(() => {
    if (user && user.role !== 'SUPER_ADMIN') {
      router.replace('/products');
    }
  }, [user, router]);

  useEffect(() => {
    return () => {
      if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    };
  }, []);

  const scheduleSearchReplace = useCallback(
    (q: string) => {
      if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
      searchDebounceRef.current = setTimeout(() => {
        const next = new URLSearchParams(searchParams.toString());
        if (q.trim()) next.set('name', q.trim());
        else next.delete('name');
        const qs = next.toString();
        router.replace(qs ? `/manage/users?${qs}` : '/manage/users');
      }, 350);
    },
    [router, searchParams],
  );

  const { data: members = [], isLoading } = useQuery({
    queryKey: ['companyUsers', nameParam],
    queryFn: () => fetchAllCompanyUsers({ name: nameParam || undefined, limit: 100 }),
    enabled: user?.role === 'SUPER_ADMIN',
  });

  const totalPages = Math.max(1, Math.ceil(members.length / PAGE_SIZE));

  if (page > totalPages) {
    setPage(1);
  }

  const safePage = Math.min(page, totalPages);

  const slice = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return members.slice(start, start + PAGE_SIZE);
  }, [members, safePage]);

  const rowPlaceholderCount = useMemo(
    () => Math.max(0, PAGE_SIZE - slice.length),
    [slice.length],
  );

  if (user?.role !== 'SUPER_ADMIN') {
    return null;
  }

  return (
    <>
      <UserModals
        inviteOpen={inviteOpen}
        setInviteOpen={setInviteOpen}
        roleMember={roleMember}
        setRoleMember={setRoleMember}
        deleteMember={deleteMember}
        setDeleteMember={setDeleteMember}
      />

      <div className={clsx(pageStyles.managePage, table.usersManagePage)}>
        <div className={pageStyles.pageHead}>
          <div className={table.pageTitleRow}>
            <h1 className={pageStyles.pageTitle}>회원 관리</h1>
            <button
              type="button"
              className={table.inviteLinkBtn}
              onClick={() => {
                setInviteOpen(true);
              }}
            >
              + 회원 초대
            </button>
          </div>
          <div className={clsx(pageStyles.toolbarCluster, table.usersToolbar)}>
            <div
              className={clsx(
                pageStyles.searchWrap,
                pageStyles.searchWrapFlex,
                table.usersSearchWrap,
              )}
            >
              <span className={pageStyles.searchIcon} aria-hidden>
                🔍
              </span>
              <input
                type="search"
                className={pageStyles.searchInput}
                placeholder="이름으로 검색하세요"
                value={draft}
                onChange={(e) => {
                  const v = e.target.value;
                  setDraft(v);
                  scheduleSearchReplace(v);
                }}
                aria-label="이름으로 검색"
              />
            </div>
            <AppButton
              nativeType="button"
              variant="primary"
              compact
              className={table.inviteDesktopBtn}
              label="회원 초대하기"
              onClick={() => {
                setInviteOpen(true);
              }}
            />
          </div>
        </div>

        {isLoading ? (
          <div className={pageStyles.contentGrow}>
            <p className={clsx(pageStyles.mutedBody, pageStyles.loadingTop)}>불러오는 중…</p>
          </div>
        ) : members.length === 0 ? (
          <div className={pageStyles.contentGrow}>
            <div className={pageStyles.emptyWrap}>
              <div className={table.emptyArtBlock} aria-hidden>
                <Image
                  src="/ic_empty_member.svg"
                  alt=""
                  className={table.emptyIllustration}
                  width={280}
                  height={225}
                />
              </div>
              <h2 className={pageStyles.emptyTitle}>아직 회원이 없어요</h2>
              <p className={pageStyles.emptySub}>
                함께 이용할 회원을 초대하고
                <br />
                간식 구매를 통합 관리하세요
              </p>
            </div>
          </div>
        ) : (
          <div className={clsx(pageStyles.contentGrow, table.usersContentGrow)}>
            <div className={table.tableHeader} role="row">
              <div role="columnheader">이름</div>
              <div role="columnheader">메일</div>
              <div role="columnheader">권한</div>
              <div role="columnheader" className={table.tableHeaderNote}>
                비고
              </div>
            </div>

            <div className={table.usersListArea}>
              <div className={table.memberList}>
                {slice.map((m) => (
                  <MemberRow
                    key={m.id}
                    member={m}
                    onDelete={() => {
                      setDeleteMember(m);
                    }}
                    onChangeRole={() => {
                      setRoleMember(m);
                    }}
                  />
                ))}
                {Array.from({ length: rowPlaceholderCount }, (_, i) => (
                  <MemberRow key={`placeholder-${String(i)}`} placeholder />
                ))}
              </div>
            </div>

            <PaginationBar
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={setPage}
              size="large"
              mode="all"
              className={table.usersPagination}
            />
          </div>
        )}
      </div>
    </>
  );
}

export default function ManageUsers() {
  return (
    <Suspense fallback={<p className={pageStyles.mutedBody}>불러오는 중…</p>}>
      <ManageUsersInner />
    </Suspense>
  );
}
