'use client';

/* eslint-disable react-hooks/incompatible-library -- react-hook-form watch() */
import type { ReactNode } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import clsx from 'clsx';
import { useQuery } from '@tanstack/react-query';
import AppButton from '@/components/ui/AppButton';
import Toast from '@/components/ui/Toast';
import PasswordVisibilityField from '@/app/(auth)/_components/PasswordVisibilityField';
import { useTimedToast } from '@/hooks/useTimedToast';
import { getInviteInfoApi, signUpInviteApi } from '@/lib/api/auth.api';
import { inviteSignupSchema, type InviteSignupFormValues } from '@/lib/schemas/inviteSignup.schema';
import { formFieldText } from '@/lib/utils/formFieldText';
import { inlineFormError } from '@/lib/utils/inlineFormError';
import * as loginStyles from '@/app/(auth)/login/login.css';
import * as inviteStyles from './inviteComplete.css';

const PW_PLACEHOLDER = '비밀번호를 입력해주세요.';
const PW2_PLACEHOLDER = '비밀번호를 다시 한 번 입력해주세요.';

function InviteShell({ children }: { children: ReactNode }) {
  return (
    <div className={loginStyles.page}>
      <div className={loginStyles.loginFrame}>
        <div className={loginStyles.titleStack}>
          <div className={inviteStyles.shell}>{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function InviteSignupPage() {
  const params = useParams<{ inviteId: string }>();
  const inviteId = params.inviteId;
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast, showToast, toastOpen, toastText } = useTimedToast(3200);

  const {
    data: invite,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['invite', inviteId],
    queryFn: () => getInviteInfoApi(inviteId),
    enabled: Boolean(inviteId),
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<InviteSignupFormValues>({
    resolver: zodResolver(inviteSignupSchema),
    mode: 'onChange',
    defaultValues: { password: '', passwordConfirm: '' },
  });

  const passwordVal = watch('password');
  const passwordConfirmVal = watch('passwordConfirm');

  const formValid = useMemo(
    () =>
      inviteSignupSchema.safeParse({
        password: formFieldText(passwordVal),
        passwordConfirm: formFieldText(passwordConfirmVal),
      }).success,
    [passwordVal, passwordConfirmVal],
  );

  const submitDisabled = isSubmitting || !formValid || !invite;

  const expired = useMemo(() => {
    if (!invite) return false;
    return new Date(invite.expiresAt).getTime() <= Date.now();
  }, [invite]);

  const passwordReg = register('password');
  const passwordConfirmReg = register('passwordConfirm');
  const passwordInline = inlineFormError(errors.password?.message, PW_PLACEHOLDER);
  const passwordConfirmInline = inlineFormError(
    errors.passwordConfirm?.message,
    PW2_PLACEHOLDER,
  );

  const onSubmit = async (body: InviteSignupFormValues) => {
    if (!inviteId || !invite) return;
    try {
      setIsSubmitting(true);
      await signUpInviteApi({
        inviteId,
        password: body.password,
        passwordConfirm: body.passwordConfirm,
      });
      router.push('/products');
    } catch (error_) {
      if (error_ instanceof Error) {
        showToast(error_.message, 'error');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!inviteId) {
    return (
      <InviteShell>
        <p className={inviteStyles.stateMessage}>잘못된 초대 링크입니다.</p>
        <nav className={inviteStyles.bottomNav}>
          <Link href="/login" className={loginStyles.signupLink}>
            로그인
          </Link>
        </nav>
      </InviteShell>
    );
  }

  if (isLoading) {
    return (
      <InviteShell>
        <p className={inviteStyles.stateMessage}>초대 정보를 불러오는 중입니다…</p>
      </InviteShell>
    );
  }

  if (isError || !invite) {
    return (
      <InviteShell>
        <h1 className={inviteStyles.stateTitle}>초대를 확인할 수 없습니다</h1>
        <p className={inviteStyles.stateMessage}>{error instanceof Error ? error.message : '링크를 다시 확인해 주세요.'}</p>
        <nav className={inviteStyles.bottomNav}>
          <Link href="/login" className={loginStyles.signupLink}>
            로그인
          </Link>
        </nav>
      </InviteShell>
    );
  }

  if (invite.isUsed) {
    return (
      <InviteShell>
        <h1 className={inviteStyles.stateTitle}>이미 사용된 초대입니다</h1>
        <p className={inviteStyles.stateMessage}>이미 가입을 완료했거나 링크가 만료되었을 수 있습니다.</p>
        <nav className={inviteStyles.bottomNav}>
          <Link href="/login" className={loginStyles.signupLink}>
            로그인
          </Link>
        </nav>
      </InviteShell>
    );
  }

  if (expired) {
    return (
      <InviteShell>
        <h1 className={inviteStyles.stateTitle}>만료된 초대 링크입니다</h1>
        <p className={inviteStyles.stateMessage}>담당자에게 새 초대를 요청해 주세요.</p>
        <nav className={inviteStyles.bottomNav}>
          <Link href="/login" className={loginStyles.signupLink}>
            로그인
          </Link>
        </nav>
      </InviteShell>
    );
  }

  return (
    <InviteShell>
      {toast ? <Toast text={toastText} variant={toast.variant} isVisible={toastOpen} /> : null}
      <h1 className={inviteStyles.title}>{`안녕하세요, ${invite.name}님!`}</h1>
      <p className={inviteStyles.sub}>비밀번호를 입력해 회원가입을 완료해주세요.</p>
      <form
        className={inviteStyles.form}
        onSubmit={(event) => {
          void handleSubmit(onSubmit)(event);
        }}
        noValidate
      >
        <div className={loginStyles.fieldStack}>
          <div className={loginStyles.fieldCol}>
            <label htmlFor="invite-email-readonly" className={loginStyles.fieldLabel}>
              이메일
            </label>
            <div className={clsx(loginStyles.inputRow, inviteStyles.inputRowReadonly)}>
              <input
                id="invite-email-readonly"
                type="email"
                readOnly
                value={invite.email}
                className={clsx(loginStyles.textInput, inviteStyles.emailInputReadonly)}
              />
            </div>
          </div>
          <PasswordVisibilityField
            id="invite-password"
            label="비밀번호"
            placeholder={PW_PLACEHOLDER}
            errorMessage={passwordInline}
            hasValue={Boolean(passwordVal)}
            registration={passwordReg}
          />
          <PasswordVisibilityField
            id="invite-password-confirm"
            label="비밀번호 확인"
            placeholder={PW2_PLACEHOLDER}
            errorMessage={passwordConfirmInline}
            hasValue={Boolean(passwordConfirmVal)}
            registration={passwordConfirmReg}
            showAriaLabel="비밀번호 확인 보기"
            hideAriaLabel="비밀번호 확인 숨기기"
          />
        </div>
        <AppButton
          nativeType="submit"
          variant="primary"
          label={isSubmitting ? '처리 중...' : '시작하기'}
          disabled={submitDisabled}
        />
      </form>
      <nav className={inviteStyles.bottomNav} aria-label="로그인 안내">
        <p className={inviteStyles.muted}>이미 계정이 있으신가요? </p>
        <Link href="/login" className={loginStyles.signupLink}>
          로그인
        </Link>
      </nav>
    </InviteShell>
  );
}
